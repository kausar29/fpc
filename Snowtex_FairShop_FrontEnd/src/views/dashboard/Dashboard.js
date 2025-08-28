import React, { lazy,useEffect } from 'react'
import {
  CBadge,
  CButton,
  CButtonGroup,
  CCard,
  CCardBody,
  CCardFooter,
  CCol,
  CProgress,
  CRow,
  CCallout,
  CCardGroup,
  CCardHeader
} from '@coreui/react'
import {
  CChartBar,
  CChartLine,
  CChartDoughnut,
  CChartRadar,
  CChartPie,
  CChartPolarArea
} from '@coreui/react-chartjs'
import { DocsLink } from 'src/reusable'
import CIcon from '@coreui/icons-react';
import { toast, ToastContainer } from "react-toastify";
import jwt_decode from "jwt-decode";
import MainChartExample from '../charts/MainChartExample.js'
import ChartBarSimple from '../charts/ChartBarSimple.js'
import { useHistory } from "react-router-dom";

import instance from 'src/axios/axiosHeader.js';
import LoaderBar from 'src/reusable/LoaderBar.js';
import { duration } from 'moment';

const WidgetsDropdown = lazy(() => import('../widgets/WidgetsDropdown.js'))
const DashboardPieChart = lazy(() => import('../widgets/DashboardPieChart.js'))

const WidgetsBrand = lazy(() => import('../widgets/WidgetsBrand.js'))


const Dashboard = () => {
  useEffect(() => {
  const token= localStorage.getItem("token");
  var decoded = jwt_decode(token);
  //console.log(decoded);
  var username= decoded.fullname;
  history.push(decoded.typeno==1?"/fairshop/transaction/order-station":"/fairshop/transaction/requisition-list");
  
  function triggerSuccess() {
    toast.success(<div>Welcome  {username}</div>);
  }
  
  triggerSuccess();
  
  }, []);

  
const history = useHistory();
  return (
    <>
    <ToastContainer
      position="top-right"
      hideProgressBar={false}
      newestOnTop={true}
      closeOnClick={false}
      draggable={false}
      rtl={false}
      autoClose={2000}
    />
      
      
    </>
  )
}

export default Dashboard
