import React, { useContext, useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  CHeader,
  CToggler,
  CHeaderBrand,
  CHeaderNav,
  CHeaderNavItem,
  CHeaderNavLink,
  CSubheader,
  CBreadcrumbRouter,
} from "@coreui/react";
//import CIcon from '@coreui/icons-react'
import Select from "react-select";
// routes config
import routes from "../routes";
import instance from "../axios/axiosHeader";
import {
  TheHeaderDropdown,
  TheHeaderDropdownMssg,
  TheHeaderDropdownNotif,
  TheHeaderDropdownTasks,
} from "./index";
import { Controller, useForm } from "react-hook-form";
import AsyncSelect from 'react-select/async';
import jwt_decode from "jwt-decode";
const TheHeader = () => {
  const token = localStorage.getItem("token");
  //console.log(token);
  var decoded = jwt_decode(token);
  var Id = decoded.userid;
  const [SelectedCompany, setSelectedCompany] = useState(null);
  const [companyvalue, setCompanyvalue] = useState();
  const dispatch = useDispatch();
  const sidebarShow = useSelector((state) => state.sidebarShow);
  const { register, handleSubmit, errors, reset, control } = useForm({

  });
  const toggleSidebar = () => {
    const val = [true, "responsive"].includes(sidebarShow)
      ? false
      : "responsive";
    dispatch({ type: "set", sidebarShow: val });
  };

  const toggleSidebarMobile = () => {
    debugger;
    const val = [false, "responsive"].includes(sidebarShow)
      ? true
      : "responsive";
    dispatch({ type: "set", sidebarShow: val });
  };
  // useEffect(() => {
  //   loadCompanyOptions();
  //   //debugger;

  // }, []);
  // const loadCompanyOptions = () => {
  //   return instance.post(`Common/GetUserWiseCompanyDDL/${Id}`).then(res => {
  //     var option = res.data.res;

  //     //console.log(option);
  //     setSelectedCompany(option);
  //     //console.log(SelectedCompany);
  //     var company_storage = JSON.parse(localStorage.getItem("company"));
  //     if (option != null) {
  //       setCompanyvalue({
  //         label: company_storage != null ? company_storage.label : option[0].label,
  //         value: company_storage != null ? company_storage.value : option[0].value,
  //       });
  //     }
  //   });
  // }
  // const handleChange = (e) => {
  //   //console.log(e);
  //   window.localStorage.removeItem("company");
  //   localStorage.setItem("company", JSON.stringify({
  //     label: e.label,
  //     value: e.value,
  //   }));
  //   setCompanyvalue({ label: e.label, value: e.value });
  // }
  return (
    <CHeader
      withSubheader
      style={{ backgroundColor: "#3c8dbc", fontWeight: "bolder" }}
    >
      <CToggler
        inHeader
        className="ml-md-3 d-lg-none"
        onClick={toggleSidebarMobile}
      />
      <CToggler
        inHeader
        className="ml-3 d-md-down-none"
        onClick={toggleSidebar}
      />
      <CHeaderBrand className="mx-auto d-lg-none">
        <h1 className="text-center  uppercase" style={{ color: "#fff" }}>Fair Price Canteen</h1>
      </CHeaderBrand>

      <CHeaderNav className="d-md-down-none mr-auto">
        <CHeaderNavItem className="px-3">
          <CHeaderNavLink to={decoded.typeno==1?"/fairshop/transaction/order-station":"/dashboard"} style={{ color: "#fff" }}>
            <CBreadcrumbRouter style={{background:"#3c8dbc"}}
          className="border-0 c-subheader-nav m-0 px-0 px-md-3"
          routes={routes}
        />
          </CHeaderNavLink>
        </CHeaderNavItem>
      </CHeaderNav>

      <CHeaderNav className="px-3">
        {/* <div className="row " >
          <div className="col-md-12" style={{ minWidth: '120px' }}>
            <Select
              name="form-field-name"
              value={companyvalue ? companyvalue : ''} // so here the default value of one will be set then updates during the on change event
              onChange={handleChange}
              options={SelectedCompany}
            />
          </div>
        </div> */}

        {/* <TheHeaderDropdownNotif />
        <TheHeaderDropdownTasks />
        <TheHeaderDropdownMssg /> */}
         <TheHeaderDropdownNotif />
        <p style={{color:"white"}}> <i class="fa fa-phone" aria-hidden="true"></i> Support : 2740</p> &nbsp;
       {/* <p style={{color:"white"}}> <i class="fa fa-bullhorn"></i> Emergency : 2737,2733</p> */}
      
        <TheHeaderDropdown />
      </CHeaderNav>

      {/* <CSubheader className="px-3 justify-content-between">
        <CBreadcrumbRouter
          className="border-0 c-subheader-nav m-0 px-0 px-md-3"
          routes={routes}
        />
      </CSubheader> */}
    </CHeader>
  );
};

export default TheHeader;
