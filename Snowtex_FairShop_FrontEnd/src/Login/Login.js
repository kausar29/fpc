import React, { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
// import '../login/Login.css';
import { useHistory } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import "../Login/Login.css";
import { toast } from "react-toastify";
import ReportBaseURL from "src/axios/ReportUrl";
import "react-toastify/dist/ReactToastify.css";
import instance from "src/axios/axiosHeader";
import ToastLoad from "src/reusable/ToastLoad";
import LoaderBar from "src/reusable/LoaderBar";
//import jwt_decode from "jwt-decode";
import $ from "jquery";
function Login() {
  //toast
  useEffect(() => {
    
    localStorage.removeItem("token");
    const tokenVar = localStorage.getItem("token");
    //var decoded = jwt_decode(tokenVar);
    if (!tokenVar) {
      CentralLogin();
    } else {
      setTimeout(function () {
        history.push("/fairshop/transaction/requisition-list");
      }, 1000);
    }
  }, []);
  const headers = {
    "Content-Type": "application/json",
  };

  const CentralLogin = async (Data) => {
    debugger;
    
    var loginApiCallUrl = window.location.href;
    var centralLoginToken = loginApiCallUrl.split("?id=");
    if (centralLoginToken.length > 1) {
      const centralUserToken = centralLoginToken[1];
        var Data = {
          tokenid: centralUserToken,
        };
        await instance
          .post("/AnotherApps/DoCentralLogin", Data, { headers })
          .then((res) => {
            if (!res.data.status) {
              localStorage.setItem("token", res.data.token);
              //localStorage.setItem("typeno", res.data.typeno);
              instance.interceptors.request.use(
                function (config) {
                  if (res.data.token) {
                    config.headers["Authorization"] = "Bearer " + res.data.token;
                  }
                  return config;
                },
                function (error) {
                  return Promise.reject(error);
                }
              );
              var Token = localStorage.getItem("token");
              var src = ReportBaseURL + "NewItem.aspx?";
              src = src + "SVN=" + Token;
              //Create a dynamic iframe here and append this to div tag
              var iframe =
                '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
                src +
                '" allowfullscreen></iframe>';
              $("#divReport").html(iframe);
              setTimeout(function () {
                history.push(res.data.typeno==1?"/fairshop/transaction/order-station":"/fairshop/transaction/requisition-list");
              }, 1000);
            } else {
              toast.error("Invalid User");
              console.clear();
            }
          })
          .catch((err) => {
            if (err) {
              toast.error("Invalid User");
              console.clear();
            }
          });
      }
  };

  //
  const schema = yup.object().shape({
    username: yup.string().required(),
    password: yup.string().required(),
  });
  const { register, handleSubmit, errors } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema),
  });

  const history = useHistory();

  const onSubmit = async (data) => { 
     console.log(data);
     debugger;
    await instance
      .post("/Login/DoLogin", data, { headers })
      .then((res) => {
        debugger;
        if (!res.data.status) {
          localStorage.setItem("token", res.data.token);
          instance.interceptors.request.use(
            function (config) {
              if (res.data.token) {
                config.headers["Authorization"] = "Bearer " + res.data.token;
              }
              return config;
            },
            function (error) {
              return Promise.reject(error);
            }
          );
          // debugger;
          var Token = localStorage.getItem("token");
          var src = ReportBaseURL + "NewItem.aspx?";
          src = src + "SVN=" + Token;
          //Create a dynamic iframe here and append this to div tag
          var iframe =
            '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
            src +
            '" allowfullscreen></iframe>';
          $("#divReport").html(iframe);
          setTimeout(function () {
             history.push("/fairshop/transaction/requisition-list");
              //window.location.reload() ;
            //window.location.href = "/fairshop/transaction/requisition-list";
           }, 1000);
        } else {
          toast.error("Invalid User");
          console.clear();
        }
      })
      .catch((err) => {
        if (err) {
          toast.error("Invalid User");
          console.clear();
        }
      });
  };

  return (
    <div className="log_in_div">
      <ToastLoad />
      <div className="row" id="divReport" style={{ display: "none" }}></div>

      <div className="login-box">
        <div className="login-logo text-center">
          <h1 className="text-uppercase gradient-text typing-demo" style={{paddingTop:"5px"}}>
           FAIR PRICE CANTEEN
          </h1>
        </div>

        <div className="login-box-body">
          <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
            <p className="login-box-msg">
              <strong style={{ fontSize: "15px" }}>
                Be Happy, Make Happy!
              </strong>
            </p>
            <div className="form-group  inputWithIcon">
              <input
                type="text"
                className="form-control "
                name="username"
                placeholder="Enter User Name"
                ref={register}
              />
              <i className="fa fa-user fa-lg fa-fw" aria-hidden="true"></i>
              {errors.username?.type === "required" && (
                <span className="text-danger">User name is required!</span>
              )}
            </div>
            <div className="form-group  inputWithIcon">
              <input
                type="password"
                className="form-control "
                name="password"
                placeholder="Enter Password"
                ref={register}
              />
              <i className="fa fa-lock fa-lg fa-fw" aria-hidden="true"></i>
              {errors.password?.type === "required" && (
                <span className="text-danger">Password is required!</span>
              )}
            </div>
            <div className="form-group login-box-footer wrap">
              <button type="submit" className="btn button">
                Sign In
              </button>
            </div>
            <div className="form-group register-span"></div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
