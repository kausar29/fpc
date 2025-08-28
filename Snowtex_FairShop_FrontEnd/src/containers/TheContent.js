import React, { Suspense, useEffect, useState } from "react";
import { Redirect, Route, Switch } from "react-router-dom";
import { CContainer } from "@coreui/react";
import jwt_decode from "jwt-decode";
// routes config
import routes from "../routes";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { ariaHidden } from "@material-ui/unstyled";

import LoaderBar from "src/reusable/LoaderBar";
import { roundToNearestMinutes } from "date-fns";

const loading = (
  <div className="pt-3 text-center">
    <div className="sk-spinner sk-spinner-pulse"></div>
  </div>
);
const TheContent = () => {
  const token = localStorage.getItem("token");

  var decoded = jwt_decode(token);
  let expirationDate = decoded.exp;
  var current_time = Date.now() / 1000;
  var diff_time = (expirationDate.toString() - current_time.toString()) * 1000;

  const [routearray, setroutearray] = useState();
  function Load() {
    return <LoaderBar />;
  }
  useEffect(() => {
   // debugger;
    
  //const token = localStorage.getItem("token");
  //console.log(token);

    //const token = localStorage.getItem("token");
    //console.log(token);

    //var decoded = jwt_decode(token);
    const getRoute = async () => {
      //console.log(decoded)
      var id = decoded.userid;
      await instance
        .post(`Menu/RoutePermission/${id}`)
        .then((res) => {
          var rtX = res.data;
          rtX.push(
            decoded.typeno == 1
              ? {
                  component: "FSMOrderStation",
                  id: 0,
                  exact: true,
                  name: "Order Station",
                  path: "/fairshop/transaction/order-station",
                }
              : {
                  component: "FSMRequisition",
                  id: 0,
                  exact: true,
                  name: "Item Requisition",
                  path: "/fairshop/transaction/requisition-list",
                }
          );
          rtX.push({
            component: "FSMViewRequisition",
            id: 0,
            exact: true,
            name: "Item Requisition Details",
            path: "/fairshop/transaction/view-requisition/:Id",
          });
          setroutearray(rtX);
        })
        .catch((err) => {
          console.log(err);
        });
    };
    getRoute();
  }, []);
  var routedb = [];
  //console.log(routearray.filter(s=>s.component== route.isPermission));
  var filtered = [];

  if (routearray) {
    routes.forEach((element) => {
      if (element.isPermission === "Error") {
        filtered.push(element);
      } else {
        routearray.forEach((el) => {
          if (element.isPermission == el.component) {
            //console.log(element);
            filtered.push(element);
          }
        });
      }
    });
    // console.log(routearray);
    // console.log(routes);
    //console.log(filtered);
  }

  //console.log(diff_time);
  function refreshData() {
    window.localStorage.clear(); //clear all localstorage
    window.localStorage.removeItem("token");
    //console.log('called');
  }
  setInterval(() => {
    refreshData();
  }, diff_time);

  const secObj = {
    userid: decoded.userid,
    adloginid: decoded.adloginid,
  };
  return (
    <main className="c-main">
      <CContainer fluid>
        <Suspense fallback={loading}>
          <GlobalValue.Provider value={secObj}>
            <Switch>
              {filtered.map((route, idx) => {
                return (
                  route.component && (
                    <Route
                      key={idx}
                      path={route.path}
                      exact={route.exact}
                      name={route.name}
                      render={(props) =>
                        localStorage.getItem("token") ? (
                          <route.component {...props} />
                        ) : (
                          <Redirect
                            to={{
                              pathname: "/login",
                              //pathname: "/fairshop/transaction/order-station",
                              state: { from: props.location },
                            }}
                          />
                        )
                      }
                    />
                  )
                );
              })}
              {filtered.length > 0 && <Redirect from="/" to="/dashboard" />}
            </Switch>
          </GlobalValue.Provider>
        </Suspense>
      </CContainer>
    </main>
  );
};

export default React.memo(TheContent);
