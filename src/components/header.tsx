/**
 * @license
 * Copyright (c) 2014, 2024, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
import { useRef, useState, useEffect } from "preact/hooks";
import * as ResponsiveUtils from "ojs/ojresponsiveutils";
import { TabData } from 'oj-c/tab-bar';
import CoreRouter = require('ojs/ojcorerouter');
import { getNavigationData } from "../routing/routes";
import "ojs/ojtoolbar";
import "ojs/ojmenu";
import "ojs/ojbutton";
import "oj-c/button";
import "oj-c/tab-bar";
import "oj-c/drawer-layout";
import "ojs/ojnavigationlist";


type Props = Readonly<{
  appName: string;
  userLogin: string;
  router: CoreRouter<any, any, any, any>;
}>;

export function Header({ appName, userLogin, router }: Props) {
  const mediaQueryRef = useRef<MediaQueryList>(window.matchMedia(ResponsiveUtils.getFrameworkQuery("sm-only")!));

  const [isSmallWidth, setIsSmallWidth] = useState(mediaQueryRef.current.matches);
  const [drawerOpened, setDrawerOpened] = useState(false);
  const [currentRoute, setCurrentRoute] = useState<string>('dashboard');


  // Get navigation data from centralized configuration
  const navData: TabData<string>[] = getNavigationData();

  useEffect(() => {
    mediaQueryRef.current.addEventListener("change", handleMediaQueryChange);
    return (() => mediaQueryRef.current.removeEventListener("change", handleMediaQueryChange));
  }, [mediaQueryRef]);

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

  function handleMediaQueryChange(e: MediaQueryListEvent) {
    setIsSmallWidth(e.matches);
    if (!e.matches) {
      setDrawerOpened(false); // Close drawer on larger screens
    }
  }

  function getDisplayType() {
    return (isSmallWidth ? "icons" : "all");
  };

  function getEndIconClass() {
    return (isSmallWidth ? "oj-icon demo-appheader-avatar" : "oj-component-icon oj-button-menu-dropdown-icon");
  }

  const handleDrawerToggle = () => {
    setDrawerOpened(!drawerOpened);
  };

  const handleTabChange = (event: any) => {
    const newPath = event.detail.value;
    router.go({ path: newPath });
  };

  const handleNavClick = (path: string) => {
    router.go({ path: path });
    setDrawerOpened(false);
  };

  return (
    <>
      <header role="banner" class="oj-web-applayout-header">
        <div class="oj-web-applayout-max-width oj-flex-bar oj-sm-align-items-center">
          <div class="oj-flex-bar-start oj-md-hide">
            <oj-c-button
              id="drawerToggleButton"
              class="oj-button-lg"
              onojAction={handleDrawerToggle}
              chroming="borderless"
              display="icons">
              <span slot="startIcon" class="oj-web-applayout-offcanvas-icon"></span>
              Application Navigation
            </oj-c-button>
          </div>
          <div class="oj-flex-bar-middle oj-sm-align-items-baseline">
            <img
              class="oj-icon demo-oracle-icon"
              title="Oracle Logo"
              alt="Oracle Logo" />
            <h1
              class="oj-sm-only-hide oj-web-applayout-header-title"
              title="Application Name">
              {appName}
            </h1>
          </div>
          <div class="oj-flex-bar-end">
            <oj-toolbar>
              <oj-menu-button id="userMenu" display={getDisplayType()} chroming="borderless">
                <span>{userLogin}</span>
                <span slot="endIcon" class={getEndIconClass()}></span>
                <oj-menu id="menu1" slot="menu">
                  <oj-option id="pref" value="pref">Preferences</oj-option>
                  <oj-option id="help" value="help">Help</oj-option>
                  <oj-option id="about" value="about">About</oj-option>
                  <oj-option id="out" value="out">Sign Out</oj-option>
                </oj-menu>
              </oj-menu-button>
            </oj-toolbar>
          </div>
        </div>
        <div role="navigation" class="oj-web-applayout-max-width oj-web-applayout-navbar oj-sm-only-hide">
          <oj-c-tab-bar
            id="navTabBar"
            class="oj-flex oj-sm-flex-items-initial oj-sm-justify-content-flex-end"
            data={navData}
            edge="top"
            layout="condense"
            selection={currentRoute}
            onselectionChanged={handleTabChange}>
          </oj-c-tab-bar>
        </div>
      </header>

      {/* Drawer as overlay complement - logically part of header */}
      <oj-c-drawer-layout start-opened={drawerOpened}>
        <div slot="start" class="drawer-start">
          <div class="drawer-header">
            <div>
              <h6>Navigation</h6>
            </div>
            <oj-c-button
              id="buttonCloser"
              display="icons"
              chroming="borderless"
              onojAction={handleDrawerToggle}
              label="Close">
              <span slot="startIcon" class="oj-ux-ico-close"></span>
            </oj-c-button>
          </div>
          <oj-navigation-list>
            <ul>
              {navData.map((item) => (
                <li key={item.itemKey}>
                  <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick(item.itemKey); }}>
                    <span class={`${item.icon && 'class' in item.icon ? item.icon.class : ''} oj-sm-margin-2x-end`}></span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </oj-navigation-list>
        </div>
      </oj-c-drawer-layout>
    </>
  );
}