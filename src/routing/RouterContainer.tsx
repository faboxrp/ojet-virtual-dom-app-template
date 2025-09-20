/**
 * @license
 * Copyright (c) 2014, 2024, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
import { h } from "preact";
import { useState, useEffect } from "preact/hooks";
import CoreRouter = require('ojs/ojcorerouter');
import { routeConfigs } from "./routes";


type Props = Readonly<{
  router: CoreRouter<any, any, any, any>;
}>;

export default function RouterContainer({ router }: Props) {
  const [currentRoute, setCurrentRoute] = useState<string>('dashboard');
  const [loadedComponents, setLoadedComponents] = useState<Map<string, any>>(new Map());

  useEffect(() => {
    const handleStateChange = (state: any) => {
      if (state && state.state) {
        setCurrentRoute(state.state.path);
      }
    };

    const subscription = router.currentState.subscribe(handleStateChange);
    router.sync();

    return () => {
      if (subscription && subscription.unsubscribe) {
        subscription.unsubscribe();
      }
    };
  }, [router]);

  const loadComponent = async (routePath: string) => {
    if (loadedComponents.has(routePath)) {
      return loadedComponents.get(routePath);
    }

    const routeConfig = routeConfigs.find(config => config.path === routePath);
    if (!routeConfig) {
      const defaultConfig = routeConfigs.find(config => config.path === 'dashboard');
      if (defaultConfig) {
        const module = await defaultConfig.component();
        const Component = module.default;
        setLoadedComponents(prev => new Map(prev).set('dashboard', Component));
        return Component;
      }
      return null;
    }

    try {
      const module = await routeConfig.component();
      const Component = module.default;
      setLoadedComponents(prev => new Map(prev).set(routePath, Component));
      return Component;
    } catch (error) {
      console.error(`Failed to load component for route: ${routePath}`, error);
      return () => <div>Error loading page</div>;
    }
  };

  const renderCurrentPage = () => {
    const Component = loadedComponents.get(currentRoute);

    if (Component) {
      return <Component />;
    }

    loadComponent(currentRoute).then(LoadedComponent => {
      if (LoadedComponent) {
        setLoadedComponents(prev => new Map(prev).set(currentRoute, LoadedComponent));
      }
    });

    return <div>Loading...</div>;
  };

  return (
    <>
      {renderCurrentPage()}
    </>
  );
}