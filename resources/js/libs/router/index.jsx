import * as React from "react";
import {
  createBrowserRouter
} from "react-router-dom";
import Home from "@pages/home";
import Policy from "@pages/policy";
import About from "@pages/about";
import Contacts from "@pages/contacts";
import ScrollToTop from '@components/lib/scrollToTop'
import Distributors from "@pages/distributors";
import Agents from "@pages/Agents";
import Blog from "@pages/blog";
import NotFound from "@pages/notFound";
import News from '@pages/news'
import Videos from "@pages/videos"
import Objects from "@pages/objects"
import Object from "@pages/object"

const router = createBrowserRouter([
  {
    path: "/not-found",
    element: <ScrollToTop>
      <NotFound></NotFound>
    </ScrollToTop>,
  },
  {
    path: "/",
    element: <ScrollToTop>
      <Home></Home>
    </ScrollToTop>,
  },
  {
    path: "/private-policy",
    element: <ScrollToTop>
      <Policy></Policy>
    </ScrollToTop>,
  },
  {
    path: "/about",
    element: <ScrollToTop>
      <About></About>
    </ScrollToTop>,
  },
  {
    path: "/contacts",
    element: <ScrollToTop>
      <Contacts></Contacts>
    </ScrollToTop>,
  },
  {
    path: "/contacts/distributors/:id",
    element: <ScrollToTop>
      <Distributors></Distributors>
    </ScrollToTop>,
  },
  {
    path: "/contacts/agents/:id",
    element: <ScrollToTop>
      <Agents></Agents>
    </ScrollToTop>,
  },
  {
    path: "/blog",
    element: <ScrollToTop>
      <Blog></Blog>
    </ScrollToTop>,
  },
  {
    path: "/blog/:id",
    element: <ScrollToTop>
      <News></News>
    </ScrollToTop>,
  },
  {
    path: "/videos",
    element: <ScrollToTop>
      <Videos></Videos>
    </ScrollToTop>,
  },
  {
    path: "/objects",
    element: <ScrollToTop>
      <Objects></Objects>
    </ScrollToTop>,
  },
  {
    path: "/objects/:id",
    element: <ScrollToTop>
      <Object></Object>
    </ScrollToTop>,
  },
  {
    path: "/*",
    element: <ScrollToTop>
      <NotFound></NotFound>
    </ScrollToTop>,
  },
]);

export default router