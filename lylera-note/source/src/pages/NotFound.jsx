import React from "react";
import { Link } from "react-router-dom";
import PageHeading from "../components/PageHeading.jsx";

export default function NotFound() {
  return (
    <>
      <PageHeading eyebrow="a little detour" title="This page wandered off." description="We couldn't find that room. Maybe it hasn't been built yet, or maybe it took a wrong turn." />
      <Link className="button button-primary" to="/">back to the beginning <span aria-hidden="true">↗</span></Link>
    </>
  );
}
