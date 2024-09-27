import { NavLink } from "react-router-dom";
import useBreadcrumbs from "use-react-router-breadcrumbs";

const userNamesById = { 1: "John" };

const DynamicDistributorsBreadcrumb = ({ match }) => (
  <span>{userNamesById[match.params.userId]}</span>
);

const CustomPropsBreadcrumb = ({ someProp }) => <span>{someProp}</span>;

// define custom breadcrumbs for certain routes.
// breadcrumbs can be components or strings.
const routes = [
  {
    path: "/",
    breadcrumb: "Главная"
  },
  {
    path: "/about",
    breadcrumb: "О компании"
  },
  {
    path: "/contacts",
    breadcrumb: "Контакты"
  },
  {
    path: "/contacts/distributors/:id",
    breadcrumb: ""
  },
  {
    path: "/blog",
    breadcrumb: "Блог"
  },
  {
    path: "/blog/:id",
    breadcrumb:  ""
  }
];

// map & render your breadcrumb components however you want.
const Breadcrumbs = () => {
  const breadcrumbs = useBreadcrumbs(routes);

  return (
    <div className="d-flex gap-2">
      {breadcrumbs.map(({ match, breadcrumb }) => (
        <NavLink key={match.pathname} to={match.pathname}>
          {breadcrumb}
        </NavLink>
      ))}
    </div>
  );
};

export default Breadcrumbs