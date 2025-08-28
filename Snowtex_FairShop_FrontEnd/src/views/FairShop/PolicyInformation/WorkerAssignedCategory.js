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


function WorkerAssignedCategory() {
    const globalValue = useContext(GlobalValue);
    const [companyList, setCompanyList] = useState([]);
    const [selectedCompany, setSelectedCompany] = useState({ value: 0, label: ""});
    const [categoryList, setCategoryList] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState({ value: 0, label: ""});
    const [editData, setEditData] = useState({ id:0});
    const [categroyAssign, setCategoryAssign] = useState([]);
    const [isdeletePermit,setIsdeletePermit] =useState(null);

    const [page, setPage] = useState(1);
    const countPerPage = 15;
   
    
  useEffect(() => {
    loadCompanyOptions();
    loadCategoryOptions();
    getCategoryAssignList();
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
      name: "Company",
      width:'30%',
      selector: "name",
      sortable: true,
    },
    {
        name: "Category",
        width:'35%',
        selector: "bnname",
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

  const loadCategoryOptions = () => {
    //debugger
     instance.post(`common/GetDropDownCallType/employeecategory`)
      .then((res) => {
        setCategoryList(res.data.res);
       // console.log(res.data.res);
      });
  };

  const loadCompanyOptions = () => {
    //debugger
     instance.post(`common/GetDropDownCallType/company`)
      .then((res) => {
        for(let i=0;i<res.data.res.length;i++){
          res.data.res[i].label= (res.data.res[i].valueString+" ("+res.data.res[i].label+")");
        }
        setCompanyList(res.data.res);
       //console.log(res.data.res);
      });
  };

  const getCategoryAssignList = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    await instance
      .post("fsm_workeracategory/getall", data)
      .then((res) => {
        setCategoryAssign(res.data.res);
      })
      .catch((err) => {
        setCategoryAssign([]);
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
    parentid: Yup.string(),//.required('Category Type is required'),
    hierarchyid: Yup.string(),//.required('Account Head is required')
});


  const { register, handleSubmit, errors, control, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  function resetForm(e) {
    setEditData({id:0}); 
     setSelectedCompany({value: 0, label: ""});  
     setSelectedCategory({value: 0, label: ""});
   // setSelectedCategoryType(editData.id==0?{value: 0, label: ""}:{value: editData.parentid, label: editData.name});
   // setSelectedAccountHead(editData.id==0?{value: 0, label: ""}:{value: editData.hierarchyid, label: editData.bnname});
     reset();
  }

  const onSubmit = async (data) =>
  {
   // debugger;
    if(selectedCompany.value==0)
        toast.warning('Company is required')
    else if(selectedCategory.value==0)
       toast.warning('Category is required')
    else{
          data.id = editData.id;
          data.parentid=selectedCompany.value;
          data.hierarchyid=selectedCategory.value;
          data.active = 1;
          data.ssogno=0;
          var fdata = { ...data, ...globalValue };

          await instance.post('fsm_workeracategory/createupdate', JSON.stringify(fdata))
              .then(res => {
                res.data.res.id > 0 && res.data.res.id <4? toast.success(res.data.res.result) : toast.warning(res.data.res.result);
                setEditData({id:0});
                resetForm();
                getCategoryAssignList();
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
                .post("fsm_workeracategory/delete", JSON.stringify(finaldata))
                .then((res) => getCategoryAssignList())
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
  setSelectedCompany({value: row.parentid, label: row.name});
  setSelectedCategory({value: row.hierarchyid, label: row.bnname});
};


    return (
        <div>
         <ToastLoad />
         <div  className="row ">
            <div class="col-md-4">

          
              <form onSubmit={handleSubmit(onSubmit)} autoComplete="off"  style={{ background: "white", padding:"15px"}}>
    
               <div className="form-horizontal" >
              <div className="row form-group">
                <label className="col-md-4  control-label required">Company</label>
                <div className="col-md-8 ">
                <Controller
                      control={control}
                      name="parentid"
                      render={({ onChange }) => (
                      <Select
                      styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                      options={companyList ? companyList : []}setSelectedCompany
                      onChange={(val) => { onChange((val.value, val.label), setSelectedCompany({ label: val.label, value: val.value})); }}
                      value={{ label: selectedCompany.label, value: selectedCompany.value}}
                      />
                      )}
                     // rules={{ required: "Please Select" }}
                    />
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-4  control-label required">
                  Category
                </label>
                <div className="col-md-8 ">
                  <Controller
                      control={control}
                      name="hierarchyid"
                      render={({ onChange }) => (
                      <Select
                      styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                      options={categoryList ? categoryList : []}
                      onChange={(val) => { onChange((val.value, val.label), setSelectedCategory({ label: val.label, value: val.value})); }}
                      value={{ label: selectedCategory.label, value: selectedCategory.value}}
                      />
                      )}
                      //rules={{ required: "Please Select" }}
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
              {categroyAssign.items ? (
                                    <DataTable
                                      title="Company Wise Worker Category Assign List"
                                      columns={columns}
                                      data={categroyAssign.items}
                                      highlightOnHover
                                      pagination
                                      paginationServer
                                      paginationTotalRows={categroyAssign.totalCount}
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
export default WorkerAssignedCategory;
