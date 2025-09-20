/**
 * @license
 * Copyright (c) 2014, 2024, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
import { h } from "preact";
import ParentContainer1 from "../Demo/ParentContainer1";

export default function DemoPage() {
  return (
    <div>
      <h2>Demo</h2>
      <div>Demonstration of REST Data Provider with CRUD operations.</div>
      <br />
      <ParentContainer1 />
    </div>
  );
}