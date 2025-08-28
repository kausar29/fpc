import React, { useContext, useEffect, useState } from "react";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import { Controller, useForm } from "react-hook-form";
import instance from "src/axios/axiosHeader";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import DataTable from "react-data-table-component";
import LoaderBar from "src/reusable/LoaderBar";
import Select from "react-select";
import { confirmAlert } from "react-confirm-alert";


function VoucherTypeWiseAccountDebitCreditList() {
  const globalValue = useContext(GlobalValue);
  const [voucherTypeList, setvoucherTypeList] = useState([]);
  const [selectedVoucherType, setSelectedVoucherType] = useState({ value: 0, label: ""});
  const [accountHeadList, setAccountHeadList] = useState([]); 
  const [selectedAccountHead, setSelectedAccountHead] = useState({ value: 0, label: ""});
  const [checkingAmountList, setCheckingAmountList] = useState([]); 
  const [selectedCheckingAmount, setCheckingAmount] = useState({ value: 0, label: ""}); 
  const [inputPermissionList, setInputPermissionList] = useState([]); 
  const [selectedInputPermission, setInputPermission] = useState({ value: -1, label: ""});  

  const [editData, setEditData] = useState({ id:0});
  const [voucherAssign, setVoucherAssign] = useState([]);
  const [isdeletePermit,setIsdeletePermit] =useState(null);
  const [page, setPage] = useState(1);
  const countPerPage = 15;

  
useEffect(() => {
  loadDebitOrCreditOptions();
  loadVoucherTypeOptions();
  loadAccountHeadOptions();
  getVoucherAssignList();
  GetUserDeletepermission();
}, [page]);

const customStyles = {
  title: {
    style: {
      fontSize: "15px",
    },
  },
  rows: {
    style: {
      minHeight: "20px",
    },
  },
  headCells: {
    style: {
      fontSize: "10px",
      fontWeight: "300",
      textTransform: "uppercase",
      backgroundColor: "#3c8dbc",
      color: "#FFF",
    },
  },
  cells: {
    style: {
      fontSize: "13px",
    },
  },
};

const columns = [
  {
    name: "SL",
    width:'5%',
    cell: (row, index) => index + 1,
    right:true
  },
  {
    name: "Voucher Type",
    width:'15%',
    selector: "name",
    sortable: true,
  },
  {
      name: "Account Head",
      width:'20%',
      selector: "bnname",
      sortable: true,
    } ,
    {
        name: "Checking DR / CR",
        width:'15%',
        selector: "bnshortname",
        sortable: true,
      }
      ,
    {
        name: "Input Permission",
        width:'15%',
        selector: "calculatedoperatorname",
        sortable: true,
      },
  {
    name: "Action",
    width:'30%',
    center: true,
    selector: (row) => (
      <div className="pull-right">
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-success btn-sm rounded-0"
              onClick={() => handleEdit(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>
            </button>
          </li>
          <li className="list-inline-item">
          {isdeletePermit===true && (
            <button
              className="btn btn-danger btn-sm rounded-0"
              onClick={() => handleDelete(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Delete"
            >
              <i className="fa fa-trash"></i>
            </button>
            )}
          </li>
        </ul>
      </div>
    ),
  },
];

const loadDebitOrCreditOptions = () => {
  //  debugger
     instance
      .post(`common/getdropdowndebitorcredit/1`)
      .then((res) => {
        setCheckingAmountList(res.data.res);
     //  console.log(res.data.res);
      });

      instance
       .post(`common/getdropdowndebitorcredit/2`)
       .then((res) => {
        setInputPermissionList(res.data.res);
      //  console.log(res.data.res);
       });
  };
const loadVoucherTypeOptions = () => {
  //debugger
   instance.post(`common/getfsmcommonselectbyhierarchy/VoucherType/0/0/0`)
    .then((res) => {
      setvoucherTypeList(res.data.res);
     // console.log(res.data.res);
    });
};

const loadAccountHeadOptions = () => {
  //debugger
   instance.post(`common/getfsmcommonselectbyhierarchy/Account Head/0/0/0`)
    .then((res) => {
      setAccountHeadList(res.data.res);
     // console.log(res.data.res);
    });
};

const getVoucherAssignList = async () => {
  var data = {
    skip: (page - 1) * countPerPage + 1,
    take: page * countPerPage,
  };
  await instance
    .post("FSM_VoucherTypeWiseAccDRCRAssign/getall", data)
    .then((res) => { 
      setVoucherAssign(res.data.res);
    })
    .catch((err) => {
      setVoucherAssign([]);
    });
};

const GetUserDeletepermission = async () => {
  debugger;
  setIsdeletePermit(null);
  
  var url=(window.location.href).split("#")[1];
  
  var data={
  id: globalValue.userid,
  menujson:url
  }
  await instance
  .post(
  "common/get_user_delete_permission",
  JSON.stringify(data) 
  )
  .then((res) => {
  if(res.data.res==="false"){
  setIsdeletePermit(false);
  }else{
  setIsdeletePermit(true);
  }
  
  })
  .catch((err) => {
  setIsdeletePermit(null);
  console.log(err)
  });
  
  };

////----
const schema = Yup.object().shape({
  id: Yup.string(),
  parentid: Yup.string(),//.required('Voucher Type is required'),
  hierarchyid: Yup.string(),//.required('Account Head is required')
});


const { register, handleSubmit, errors, control, reset } = useForm({
  mode: "onTouched",
  resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
});

function resetForm(e) {
    setEditData({id:0}); 
    setSelectedVoucherType({value: 0, label: ""});
    setSelectedAccountHead({value: 0, label: ""});  
    setInputPermission({ value: -1, label: ""});
    setCheckingAmount({value: "0", label: ""});
    reset();
}

const onSubmit = async (data) =>
{
 // debugger;
 if(selectedVoucherType.value==0)
    toast.warning('Voucher Type is required')
  else if(selectedAccountHead.value==0)
      toast.warning('Account Head is required')
  else if(selectedCheckingAmount.value==0)
    toast.warning('cheking amount is required')
  else if(selectedInputPermission.value==-1)
    toast.warning('Input permission is required')
  else{
        data.id = editData.id;
        data.parentid=selectedVoucherType.value;
        data.hierarchyid=selectedAccountHead.value;
        data.debitorcredit = selectedCheckingAmount.value ;
        data.calculatedoperator  = selectedInputPermission.value;
        data.active = 1;
        data.ssogno=0;
        var fdata = { ...data, ...globalValue };

        await instance.post('FSM_VoucherTypeWiseAccDRCRAssign/createupdate', JSON.stringify(fdata))
            .then(res => {
              res.data.res.id > 0 && res.data.res.id <4? toast.success(res.data.res.result) : toast.warning(res.data.res.result);
              setEditData({id:0});
              resetForm();
              getVoucherAssignList();
            })
            .catch(error => {
              toast.warning(error);
            });
          }
        }


const handleDelete = (row) => {
var finaldata = { ...row, ...globalValue };
confirmAlert({
  customUI: ({ onClose }) => {
    return (
      <div className="alert alert-success">
        <h1>Are you sure?</h1>
        <p>You want to delete this record?</p>
        <button className="btn btn-danger" onClick={onClose}>
          No
        </button>{" "}
        <button
          className="btn btn-success"
          onClick={() => {
            instance
              .post("FSM_VoucherTypeWiseAccDRCRAssign/delete", JSON.stringify(finaldata))
              .then((res) => getVoucherAssignList())
              .catch((error) => console.log(error))
              .finally(toast.success("SuccessFully Deleted"));
            onClose();
          }}
        >
          Yes, Delete it!
        </button>
      </div>
    );
  },
});
};

const handleEdit = (row) => {
setEditData(row);
setSelectedVoucherType({value: row.parentid, label: row.name});
setSelectedAccountHead({value: row.hierarchyid, label: row.bnname});
setCheckingAmount({value:row.debitorcredit,label:row.bnshortname}); 
setInputPermission({value:row.calculatedoperator,label:row.calculatedoperatorname}); 
};


  return (
      <div>
       <ToastLoad />
       <div  className="row ">
          <div class="col-md-4">
            <form onSubmit={handleSubmit(onSubmit)} autoComplete="off"  style={{ background: "white", padding:"15px"}}>
             <div className="form-horizontal" >
            <div className="row form-group">
              <label className="col-md-4  control-label required">Voucher Type</label>
              <div className="col-md-8 ">
              <Controller
                    control={control}
                    name="parentid"
                    render={({ onChange }) => (
                    <Select
                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                    options={voucherTypeList ? voucherTypeList : []}
                    onChange={(val) => { onChange((val.value, val.label), setSelectedVoucherType({ label: val.label, value: val.value})); }}
                    value={{ label: selectedVoucherType.label, value: selectedVoucherType.value}}
                   
                    />
                    )}
                  />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-4  control-label required">
                Account Head
              </label>
              <div className="col-md-8 ">
                <Controller
                    control={control}
                    name="hierarchyid"
                    render={({ onChange }) => (
                    <Select
                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                    options={accountHeadList ? accountHeadList : []}
                    onChange={(val) => { onChange((val.value, val.label), setSelectedAccountHead({ label: val.label, value: val.value})); }}
                    value={{ label: selectedAccountHead.label, value: selectedAccountHead.value}}
                    />
                    )}
                    //rules={{ required: "Please Select" }}
                  />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-4  control-label required">
              Checking Amount
              </label>
              <div className="col-md-8 ">
                <Controller
                    control={control}
                    name="debitorcredit"
                    render={({ onChange }) => (
                    <Select
                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                    options={checkingAmountList}
                    onChange={(val) => { onChange((val.value, val.label), setCheckingAmount({ label: val.label, value: val.value})); }}
                    value={{ label: selectedCheckingAmount.label, value: selectedCheckingAmount.value}}
                    />
                    )}
                  />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-4  control-label required">
              Input Permission
              </label>
              <div className="col-md-8 ">
                <Controller
                    control={control}
                    name="calculatedoperator" 
                    render={({ onChange }) => (
                    <Select
                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                    options={ inputPermissionList} 
                    onChange={(val) => { onChange((val.value, val.label), setInputPermission({ label: val.label, value: val.value})); }}
                    value={{ label: selectedInputPermission.label, value: selectedInputPermission.value}}
                    />
                    )}
                  />
              </div>
            </div>
          </div>
      <div className="row form-group">
        <div className="col-lg-12 ">
          <ul className="list-inline m-0 pull-right">
            <li className="list-inline-item">
              <button
                type="submit"
                className="btn btn-primary"
                data-toggle="tooltip"
                data-placement="top"
                title="Create"
              >
                <i className="fa fa-floppy-o"></i> 
                {editData.id>0? 'Update':'Create'}
               
              </button>
            </li>
            <li className="list-inline-item">
              <button 
                type="reset"
                onClick={resetForm}
                className="btn btn-danger"

                data-toggle="tooltip"
                data-placement="Reset"
                title="Reset"
              >
                <i className="fa fa-repeat"> </i> Reset
              </button>
            </li>
    
          </ul>
        </div>
      </div>
    </form>

          </div>
          <div class="col-md-8">
            <div>
            {voucherAssign.items ? (
                                  <DataTable
                                    title="Voucher Type Wise Account Head Assign Rate List"
                                    columns={columns}
                                    data={voucherAssign.items}
                                    highlightOnHover
                                    pagination
                                    paginationServer
                                    paginationTotalRows={voucherAssign.totalCount}
                                    paginationPerPage={countPerPage}
                                    // touchScrollEnabled={true}
                                    paginationComponentOptions={{
                                      noRowsPerPage: true,
                                    }}
                                    onChangePage={(page) => setPage(page)}
                                    customStyles={customStyles}
                                    noHeader={true}
                                  />
                                ) : (
                                  <LoaderBar />
                                )}
            </div>
          </div>
       </div>
 
  
</div>
  )
}
export default VoucherTypeWiseAccountDebitCreditList;
