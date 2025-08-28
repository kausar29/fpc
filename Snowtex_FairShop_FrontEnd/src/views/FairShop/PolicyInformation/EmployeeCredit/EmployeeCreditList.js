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
import moment from "moment";

function EmployeeCreditList() {
    const globalValue = useContext(GlobalValue);
    const [categoryData, setCategoryData] = useState([{ value: 0, label: ""}]); 
    const [selectedCategory, setselectedCategory] = useState({ value: 0, label: ""});
    const [editData, setEditData] = useState({ id:0});
    const [creditPolicy, setcreditPolicy] = useState([]);
    const [page, setPage] = useState(1);
    const countPerPage = 15;
    const inputStyle = { paddingLeft:"8px" , fontSize:"15px",width: '100%', height: "35px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };
    const [date, setDate] = useState(moment(new Date()).format("YYYY-MM-DD") );

  useEffect(() => {
 
    loadcategory();
    getList();

  }, [page]);

  const schema = Yup.object().shape({
    categoryId: Yup.string().required('Select a Category.'),
    effectiveDate: Yup.string().required('Effective Date is required'),
    fixedAmount: Yup.number().required('Fixed Amount is required').min(1000, 'Minimum 1000 Tk. required.'),
    salaryPercent: Yup.number().required('Salary Percent is required').max(100, 'Salary Percent cannot be more than 100').min(50, 'Salary Percent minimum 50% Required.'),
    pFYesNo: Yup.boolean().required('PF selection is required'),
    pFPercent: Yup.number().max(100, 'PF Percent cannot be more than 100'),
});

const { register, handleSubmit, errors, control, reset } = useForm({
  mode: "onTouched",
  resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
});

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
      width:'10%',
      cell: (row, index) => index + 1,
      right:true
    },
    {
      name: "Category",
      width:'15%',
      selector: "categoryId",
      sortable: true,
      cell: row => {
        const category = categoryData.find(cat => cat.value === row.categoryId);
        return category ? category.label : 'N/A';
    }
    },
    {
      name: "Effective Date",
      width:'15%',
      selector: "effectiveDate",
      sortable: true,
      cell: row => moment(row.effectiveDate).format('D MMMM YYYY')
    },
    {
        name: "Fixed Amount",
        width:'15%',
        selector: "fixedAmount",
        sortable: true,
      },
      {
          name: "Salary Percent",
          width:'15%',
          selector: "salaryPercent",
          sortable: true,
        },
        {
            name: "PF Yes/No",
            width:'15%',
            selector: "pFYesNo",
            sortable: true,
            cell: row => row.pFYesNo === 1 ? 'Yes' : 'No'
          },
        {
        name: "PF Percent",
        width:'15%',
        selector: "pFPercent",
        sortable: true,
      }
  ];

  const loadcategory = () => { 
    instance
     .post(`common/getdropdowncalltype/employeecategory`)
     .then((res) => {
      res.data.res.push({value:0,label:""})  ;
      setCategoryData(res.data.res); 
     });
 };

  const getList = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    await instance
      .post("fsm_Policy/getall", data)
      .then((res) => { 
        setcreditPolicy(res.data.res);
      })
      .catch((err) => {
        setcreditPolicy([]);
      });
  };
  

  function resetForm(e) {
     setselectedCategory({value: 0, label: ""});
     reset();
  }

  const onSubmit = async (data) =>
  {
 
   // debugger;
   if(selectedCategory.value==0)
      toast.warning('category is required')
    else if((data.pFYesNo && data.pFPercent =="")||(data.pFYesNo && data.pFPercent ==0)) 
    toast.warning('PF Percent Required');
    else if((data.fixedAmount =="")||(data.fixedAmount <=0)) 
      toast.warning('Fixed Amount Required');
    else if((data.salaryPercent =="")||(data.salaryPercent <=0)) 
      toast.warning('Salary Percent Required');
    else if(data.salaryPercent>100) 
      toast.warning('Salary Percent Excess 100%');
    else if(data.pFPercent>100) 
      toast.warning('PF Percent Excess 100%');
    else{
          data.active = 1;
          data.ssogno=0;
          data.pFYesNo = data.pFYesNo==true?1:0; 
          data.pFPercent = data.pFYesNo==true? data.pFPercent:0; 
          data.categoryId = selectedCategory.value; 
          var fdata = { ...data, ...globalValue };
          console.log(fdata);
        

          await instance.post('fsm_Policy/CreateUpdate', JSON.stringify(fdata))
              .then(res => {
                res.data.res.id > 0 && res.data.res.id <4? toast.success("Save Operation Successfull !!") : toast.warning(res.data.res.result);
                getList();
                resetForm();
           
              })
              .catch(error => {
                toast.warning(error);
              });
            }
          }


// const handleDelete = (row) => {
//   var finaldata = { ...row, ...globalValue };
//   confirmAlert({
//     customUI: ({ onClose }) => {
//       return (
//         <div className="alert alert-success">
//           <h1>Are you sure?</h1>
//           <p>You want to delete this record?</p>
//           <button className="btn btn-danger" onClick={onClose}>
//             No
//           </button>{" "}
//           <button
//             className="btn btn-success"
//             onClick={() => {
//               instance
//                 .post("fsm_vouchertypewiseaccassign/delete", JSON.stringify(finaldata))
//                 .then((res) => getList())
//                 .catch((error) => console.log(error))
//                 .finally(toast.success("SuccessFully Deleted"));
//               onClose();
//             }}
//           >
//             Yes, Delete it!
//           </button>
//         </div>
//       );
//     },
//   });
// };
// const handleEdit = (row) => {
//   setEditData(row);   
//   setselectedCategory({value: row.parentid, label: row.name});
// };


    return (
        <div>
         <ToastLoad />
         <div  className="row ">
            <div class="col-md-4">

          
              <form onSubmit={handleSubmit(onSubmit)} autoComplete="off"  style={{ background: "white", padding:"15px"}}>
    
               <div className="form-horizontal" >
              <div className="row form-group">
                <label className="col-md-4  control-label required">Category</label>
                <div className="col-md-8 ">
                <Controller
                      control={control}
                      name="categoryId"
                      render={({ onChange }) => (
                      <Select
                      styles={{ menu: (provided) => ({ ...provided, zIndex: 9999, }) }}
                      options={categoryData ? categoryData : []}
                      onChange={(val) => { onChange((val.value, val.label), setselectedCategory({ label: val.label, value: val.value})); }}
                      value={{ label: selectedCategory.label, value: selectedCategory.value}}
                      />
                      )}
                     // rules={{ required: "Please Select" }}
                    />
                        {errors.categoryId && (
                      <span className="text-danger">{errors.categoryId.message}</span>
                      )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-4  control-label required">
                  Effective Date
                </label>
                <div className="col-md-8 ">
                     <input type="date" style={inputStyle} name="effectiveDate" defaultValue={date} placeholder=""  ref={register} />
                      {errors.effectiveDate && (
                      <span className="text-danger">{errors.effectiveDate.message}</span>
                      )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-4  control-label required">
                 Fixed Amount
                </label>
                <div className="col-md-8 ">
                     <input type="number" style={inputStyle} name="fixedAmount" defaultValue={5000}  placeholder="" ref={register} />
                     {errors.fixedAmount && (
                      <span className="text-danger">{errors.fixedAmount.message}</span>
                      )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-4  control-label required">
                 Salary Percent
                </label>
                <div className="col-md-8 ">
                     <input type="number" style={inputStyle} name="salaryPercent" placeholder="" defaultValue={100} ref={register} />
                     {errors.salaryPercent && (
                      <span className="text-danger">{errors.salaryPercent.message}</span>
                      )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-4  control-label required">
                 PF Yes/No
                </label>
                <div className="col-md-8">
                                    <input type="checkbox" name="pFYesNo" ref={register} defaultChecked={false} />
                      {errors.pFYesNo && (
                      <span className="text-danger">{errors.pFYesNo.message}</span>
                      )}
                 </div>
              </div>
              <div className="row form-group">
                <label className="col-md-4  control-label">
                 PF Percent
                </label>
                <div className="col-md-8 ">
                     <input type="number" style={inputStyle} name="pFPercent" defaultValue={0}  placeholder=""  ref={register} />
                     {errors.pFPercent && (
                      <span className="text-danger">{errors.pFPercent.message}</span>
                      )}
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
              {creditPolicy.items ? (
                                    <DataTable
                                      title="Voucher Type Wise Account Head Assign Rate List"
                                      columns={columns}
                                      data={creditPolicy.items}
                                      highlightOnHover
                                      pagination
                                      paginationServer
                                      paginationTotalRows={creditPolicy.totalCount}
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
export default EmployeeCreditList;
