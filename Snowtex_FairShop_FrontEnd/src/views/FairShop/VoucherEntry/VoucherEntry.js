import React, { useContext, useEffect, useState , useRef } from "react";
import GlobalValue from "src/GlobalValue";
import { useHistory } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import { Controller, useForm } from "react-hook-form";
import instance from "src/axios/axiosHeader";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import DataTable from "react-data-table-component";
import LoaderBar from "src/reusable/LoaderBar";
import Select from "react-select";
import AsyncSelect from "react-select/async";
import moment from "moment";
import { confirmAlert } from "react-confirm-alert";
import * as XLSX from 'xlsx';
import EditSize from "src/views/Setup/Size/EditSize";


function VoucherEntry() { 
    const globalValue = useContext(GlobalValue);
    const [voucherTypeList, setvoucherTypeList] = useState([]);
    const [assignData, setAssignData] = useState([]);
    const [companyData, setCompanyData] = useState([]); 
    const [isdeletePermit,setIsdeletePermit] =useState(null);
    const [page, setPage] = useState(1);
    const [dataId, setDataId] = useState(0); 
    const [totalCount, setTotalCount] = useState(0); 
    const [type_FSM_ACC_LedgerDebitCreditData, setType_FSM_ACC_LedgerDebitCreditData] = useState([]); 
    const [voucherTypeId, setVoucherTypeId] = useState(0); 
    const [selectedVoucherType, setSelectedVoucherType] = useState({ value: '', label: '' });
    const countPerPage = 1000;
    const [ledgerExcelUploadeddata, setLedgerExcelUploadeddata] = useState([]);  
    const [storeData, setStoreData] = useState([]);


    const inputStyle = {
        width: "100%",
        height: "38px",
        border: "1px solid #ced4da",
        borderRadius: "0.25rem",
        borderRadius: "0.25rem",
        paddingLeft:"8px"
      };

      const schema = Yup.object().shape({
        transactionDate: Yup.string().required("Transaction Date required."),
      });

  const { register, handleSubmit, errors, control, reset, getValues , setValue} = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    });

    useEffect(() => {

      

  
  


      loadVoucherType();
      loadCompanyData();
      loadStoreOptions();
    }, [page,setValue]);


    const loadVoucherType = () => {
         instance
          .post("common/getfsmcommonselectbyhierarchy/VoucherType/0/0/0")
          .then((res) => setvoucherTypeList(res.data.res));
      };

      const loadAccountAssignData = (id) => {
        
        instance
          .post(`common/getdropdownaccounthead?param1=${id}`)
          .then((res) =>{
            setAssignData(res.data.res);
            setVoucherTypeId(id);
          }
        ); 
      };

      const loadCompanyData = () => {
        instance
         .post(`common/getdropdowncalltype/company`)
         .then((res) => {
          const data = res.data.res.map(item => {
            return {
              value: item.value,
              label: item.valueString+ ' ('+item.label+')',
              valueString: item.valueString 
            };
          }); 
          console.log(data);
          setCompanyData(data);
         });
     };
     
     const loadStoreOptions = () => {
      //debugger
      instance
        .post(
          `common/getdropdownpermitcalltype/fsm_permit_store/${globalValue.userid}/1`
        )
        .then((res) => {
          setStoreData(res.data.res);
          // console.log(res.data.res);
        });
    };
  
 

      const add = () => {
        const values = getValues();
        console.log('values',values); 
        const { AccountHeadId, debit, credit } = values;
        if (!AccountHeadId || !AccountHeadId.id) {
          toast.error("Please select an Account Head.");
          return;
        }
        if (!(parseFloat(debit) > 0 || parseFloat(credit) > 0)) {
          toast.error("Please enter a debit or credit value greater than zero.");
          return;
        }

        const newEntry = {
          id:0,
          accountCodeId: AccountHeadId.id,
          debit: parseFloat(debit) || 0,
          credit: parseFloat(credit) || 0,
          accountName: AccountHeadId.label
        };
        console.log('newEntry',newEntry);


        const exists = type_FSM_ACC_LedgerDebitCreditData.some(element => element.accountCodeId === newEntry.accountCodeId);
        if(exists){
          toast.error("Duplicate Account Head.");
          return ;
        }


        setType_FSM_ACC_LedgerDebitCreditData([...type_FSM_ACC_LedgerDebitCreditData, newEntry]);
        setValue('AccountHeadId', '');
        setValue('debit', '');
        setValue('credit', '');
      };

      const onSubmit = async (data) => {
        var values =  getValues();
        console.log('getValues',getValues());
        console.log('data',data);
        try {
          // Check if voucherTypeId is selected
          if (!voucherTypeId) {
            toast.error("Please select a voucher type.");
            return;
          }
          if (values.CompanyId === undefined) {
            toast.error("Please select a company.");
            return;
          }
          if (values.storeid === undefined) {
            toast.error("Please select a store.");
            return;
          }
          // Check if type_FSM_ACC_LedgerDebitCreditData has entries
          if (type_FSM_ACC_LedgerDebitCreditData.length === 0) {
            toast.error("Please add debit/credit entries.");
            return;
          }
          // Check if debit and credit values balance
          const totalDebit = type_FSM_ACC_LedgerDebitCreditData.reduce((acc, entry) => acc + parseFloat(entry.debit || 0), 0);
          const totalCredit = type_FSM_ACC_LedgerDebitCreditData.reduce((acc, entry) => acc + parseFloat(entry.credit || 0), 0);
          if (totalDebit !== totalCredit) {
            toast.error("Debit and Credit amounts must balance.");
            return;
          }
          // Proceed with your data submission logic
          const mergedData = { ...data, ...globalValue, type_FSM_ACC_LedgerDebitCreditData };
          const finalData = {
            ...values,
            ...mergedData,
            Id: dataId,
            voucherTypeId:voucherTypeId,
            CompanyId:values.CompanyId.value  ,
            storeid:values.storeid.value 
          };
          console.log('finalData',finalData);
          var message = dataId > 0 ? 'updated' : 'saved';
          const response = await instance.post("FSM_ACC_Ledger/CreateUpdate", finalData);
          if (response.data.res.id < 4) {
            toast.success(`Data ${message} successfully!`, {
              position: toast.POSITION.TOP_RIGHT
            });
            resetForm(); 
          } else {
            toast.warn(`Data ${message} failed!`, {
              position: toast.POSITION.TOP_RIGHT
            });
          }
      
        } catch (error) {
          console.error(error);
        }
      };

      function resetForm() {
        setDataId(0);
        reset({
          CompanyId:null,
          storeid:null
        }
        );
        setType_FSM_ACC_LedgerDebitCreditData([]);
        setSelectedVoucherType({id:'', name:''});
      }

    const deleteItem = (index) => {
    const updatedData = [...type_FSM_ACC_LedgerDebitCreditData];
    updatedData.splice(index, 1);
    setType_FSM_ACC_LedgerDebitCreditData(updatedData);
  };

  const loadladgerByVoucherNo = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
      instance
      .post(`FSM_ACC_Ledger/GetAll?param1=${event.target.value}`,data)   
      .then((x) =>{
        console.log(x.data.res);
        const res =  x.data.res;
        if(res.totalCount>0){
          const transformedData = res.items.map(item => ({
            ...item,
            id: item.ladgerDebitCreditId, 
          }));
          setType_FSM_ACC_LedgerDebitCreditData(transformedData);  
          const headdata = res.items[0];
          const newVoucherType = { value: headdata.voucherTypeId, label: headdata.voucherName }; 
          setSelectedVoucherType(newVoucherType);
          setVoucherTypeId(headdata.voucherTypeId); 
          setValue('transactionDate', moment(headdata.transactionDate).format('YYYY-MM-DD'));
          setValue('remarks', headdata.remarks);
          setValue('chequeNumber', headdata.chequeNumber);
          setValue('chequeDate', moment(headdata.chequeDate).isBefore(moment('2000-01-01')) ? null : moment(headdata.chequeDate).format('YYYY-MM-DD'));
          setDataId( headdata.id); 
          loadAccountAssignData(headdata.voucherTypeId); 
          setValue('CompanyId', {value:headdata.companyId, label:headdata.companyName}); 
          setValue('storeid', {value:headdata.storeId, label:headdata.storeName}); 
        }
      }
    );
    }
  };

  const handleFileChange = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      const file = files[0];
      ImportXLSX(file);
    }
  };

  const fileInputRef = useRef(null);
  const handleUploadButtonClick = () => {
    fileInputRef.current.click(); 
  };


  const ExportXLSX = () => {
    instance.get('FSM_ACC_Ledger/GetSampleFile', { responseType: 'blob' })
      .then((response) => {
        const url = window.URL.createObjectURL(new Blob([response.data], { type: response.headers['content-type'] }));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'FPC_Voucher_Upload_Format.xlsx'); // filename for download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      })
      .catch((error) => console.error('Error downloading the file:', error));
  };


  const ImportXLSX = (file) => {
    const reader = new FileReader();
    reader.onload = function(e) {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const range = XLSX.utils.decode_range(sheet['!ref']);
        const formattedData = [];
        for (let R = range.s.r; R <= range.e.r; ++R) {
            for (let C = range.s.c; C <= range.e.c; ++C) {
                const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
                const cell = sheet[cellAddress];
                if (cell) {
                    formattedData.push({ Location: cellAddress, Value: cell.w });
                } else {
                    formattedData.push({ Location: cellAddress, Value: '' });
                }
            }
        } 
      const pdata =   transformExcelData(formattedData);
      fileInputRef.current.value = null; 
      console.log(pdata); 
      setLedgerExcelUploadeddata(pdata)
    };
    reader.readAsArrayBuffer(file);
};


  const transformExcelData = (excelData) => {
    const headers = {};
    for (let i = 0; i < 15; i++) { 
        const cell = excelData[i];
        headers[cell.Location] = cell.Value;
    }
    const dataObjects = [];
    let rowIndex = 2;
    while (true) {
        const rowData = {};
        let isEmptyRow = true;

        for (let col in headers) {
            const cellAddress = `${col.charAt(0)}${rowIndex}`;
            const cellData = excelData.find(cell => cell.Location === cellAddress);
            rowData[headers[col]] = cellData ? cellData.Value : '';
            if (cellData && cellData.Value !== '') {
                isEmptyRow = false;
            }
        }
        if (isEmptyRow) {
            break; 
        }
        dataObjects.push(rowData);
        rowIndex++;
    }
    return dataObjects;
};

    const handleSaveLedger = async()=> {
    if(ledgerExcelUploadeddata.length<2){
      toast.warn(`Please upload excel before save!`, {
        position: toast.POSITION.TOP_RIGHT
      });
      return ; 
    }
 
if (!validateVouchers(ledgerExcelUploadeddata)){

  return ;
}

    const mergedData = { 
        ...globalValue, 
        uploaddata:ledgerExcelUploadeddata   
      }; 
    const response = await  instance.post("FSM_ACC_Ledger/uploadledgerdata", mergedData );
    if (response.data.res.id ==1) {
      toast.success(`Data Upload successfully!`, {
        position: toast.POSITION.TOP_RIGHT
      });
      setLedgerExcelUploadeddata([]); 
    } else {
      toast.warn(`Data Upload failed!`, {
        position: toast.POSITION.TOP_RIGHT
      });
    }
    };


    const validateVouchers = (vouchers) => {
      const voucherMap = new Map();
      vouchers.forEach((voucher) => {
        const { mirrorvoucherno, debit, credit } = voucher;
        const debitValue = parseFloat(debit);
        const creditValue = parseFloat(credit);
        if (!voucherMap.has(mirrorvoucherno)) {
          voucherMap.set(mirrorvoucherno, { totalDebit: 0, totalCredit: 0 });
        }
        const totals = voucherMap.get(mirrorvoucherno);
        totals.totalDebit += debitValue;
        totals.totalCredit += creditValue;
      });
       console.log('voucherMap: ', voucherMap.entries());

      for (const [key, { totalDebit, totalCredit }] of voucherMap.entries()) {
        if (totalDebit !== totalCredit) {
          toast.info(`Mis Vo.No ${key}: Debit: ${totalDebit}, Credit: ${totalCredit}`, {
            position: toast.POSITION.TOP_RIGHT
          });
          return false;
        }
      }
      return true;
    };


  return (
    <div>
     <ToastLoad />
     <div   style={{ background: "white", padding:"15px 15px"}}>
     <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
     <div  className="row" >
        <div class="col-md-4">
           <div className="form-horizontal" >
          <div className="row form-group">
            <label className="col-md-4  control-label required">Voucher Type</label>
            <div className="col-md-8">
            <Controller
                      control={control}
                      name="voucherTypeId"
                      render={({ field }) => (
                        <Select
                          {...field}
                          classNamePrefix="select"
                          cacheOptions
                          defaultOptions 
                          value={selectedVoucherType}
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                              width: 400,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={voucherTypeList || []}
                          onChange={(selectedOption) => {
                            field?.onChange(selectedOption); 
                            setSelectedVoucherType(selectedOption);
                            loadAccountAssignData(selectedOption.value); 
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
          </div>
            <div className="row form-group">
            <label className="col-md-4  control-label required">Company</label>
              <div className="col-md-8">
              <Controller
                  control={control}
                  name="CompanyId"
                  as={
                    <Select
                      classNamePrefix="select"
                      cacheOptions
                      defaultOptions
                      
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                          width: 400,
                        }),
                      }}
                      getOptionLabel={(e) => e.label} 
                      getOptionValue={(e) => e.value}
                      options={companyData ? companyData : []} 
                      ref={register}
                    />
                  }
                />
              </div>
            </div>


          <div className="row form-group">
                   <label className="col-md-4 control-label">
                  Transaction Date
                </label>
                <div className="col-md-8 ">
                  <input
                    type="date"
                    style={inputStyle}
                    name="transactionDate"
                    placeholder="Transaction Date"
                    ref={register}
                  />
                   {errors.transactionDate && (
                      <span style={{ color: "hotpink" }}>
                        {errors.transactionDate.message}
                      </span>
                    )}
                </div>
          </div>


          <div className="row form-group">
            <label className="col-md-4  control-label required">Store</label> 
              <div className="col-md-8">
              <Controller
                  control={control}
                  name="storeid"
                  as={
                    <Select
                      classNamePrefix="select"
                      cacheOptions
                      defaultOptions
                      
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                          width: 400,
                        }),
                      }}
                      getOptionLabel={(e) => e.label} 
                      getOptionValue={(e) => e.value}
                      options={storeData ? storeData : []} 
                      ref={register}
                    />
                  }
                />
              {/* <Controller
                      control={control}
                      name="storeid"
                      render={({ onChange }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={storeData}
                          onChange={(e) => {
                            onChange(
                              (e.value, e.label),
                              setSelectedStore({
                                label: e.label,
                                value: e.value,
                              })
                            );
                          }}
                          value={{
                            label: selectedStore.label
                              ? selectedStore.label
                              : "",
                            value: selectedStore.value
                              ? selectedStore.value
                              : 0,
                          }}
                        />
                      )}
                      ref={register}
                    /> */}
              
              </div>
            </div>




        </div>
        </div>
        <div class="col-md-4">
        <div className="row form-group">
                <label className="col-md-4  control-label">
                  Voucher Number
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="voucherNo"
                    placeholder="Enter Voucher Number"
                    ref={register}
                    onKeyDown={loadladgerByVoucherNo} 
                  />
                </div>
          </div>
          <div className="row form-group">
                <label className="col-md-4  control-label">
                  Check/Invoice No
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="chequeNumber"
                    placeholder="Enter Invoice Number"
                    ref={register}
                  />
                </div>
          </div>
          <div className="row form-group">
                <label className="col-md-4  control-label">
                Check/Invoice Date
                </label>
                <div className="col-md-8 ">
                  <input
                    type="date"
                    style={inputStyle}
                    name="chequeDate"
                    placeholder="cheque Date"
                    ref={register}
                  />
                </div>
          </div>
     </div>
     <div class="col-md-4" >
        <div className="row form-group">
            <div className="col-md-12">
                <label className="control-label">
                Narration
                </label><br></br>
                <textarea
                    rows="3"
                    name="remarks"
                    placeholder="Enter your Narration Maximum Characters 250!!!"
                    ref={register}
                    style={{ width: '100%', borderRadius: '3px' }}
                ></textarea>
            </div>
        </div>
     </div>
    </div>
    <div class="row" style ={{paddingLeft:"180px"}}>
        <div class="col-md-12" >
        <div className="row form-group">
          
            <div className="col-md-3 ">
            <label className="control-label required">Select Account Head</label>
              <Controller
                control={control}
                name="AccountHeadId"
                as={
                  <Select
                    classNamePrefix="select"
                    cacheOptions
                    defaultOptions
                    styles={{
                      menu: (provided) => ({
                        ...provided,
                        zIndex: 9999,
                        width: 400,
                      }),
                    }}
                    getOptionLabel={(e) => e.label}
                    getOptionValue={(e) => e.id}
                    options={assignData ? assignData : []} 
                   
                  />
                }
              />
           
            </div>
                <div className="col-md-2 ">
                <label className="control-label">
                Debit
                </label>
                  <input
                    type="text"
                    style={inputStyle}
                    name="debit"
                    placeholder=""
                    ref={register}
                  />
                </div>
                <div className="col-md-2 ">
                <label className="control-label">
                Credit
                </label>
                  <input
                    type="text"
                    style={inputStyle}
                    name="credit"
                    placeholder=""
                    ref={register}
                  />
                </div>
                <div class="col-md-2">
                    <br></br>
                    <button 
                    type="button"
                    onClick={add}
                    className="btn btn-primary"

                    data-toggle="tooltip"
                    data-placement="view"
                    title="add"
                    >
                    <i className="fa fa-plus"></i>  Add
                    </button>
                </div>
          </div>
        </div>
    </div>
 </form>
 </div>
<br></br>
<div className="row">
<div className="col-md-8">
    <div style={{ background: "white", padding: "15px 15px",  fontSize: "16px", minHeight: "500px", position: "relative" }}>
            <div className="row">
              <div className="col-md-12">
                 
                <table style={{ width: "100%", fontSize: "17px" }} border="1" cellPadding={5}>
                  <thead className="table-header">
                    <tr style={{ background: "rgb(60, 141, 188)", color: "white" }}>
                      <th className="text-center">SL</th>
                      <th className="text-center">Account Head</th>
                      <th className="text-center" style={{ width: "100px" }}>Debit</th>
                      <th className="text-center" style={{ width: "100px" }}>Credit</th>
                      <th className="text-center" style={{ width: "150px" }}>Action</th>
                    </tr>
                  </thead>
                  <tbody style={{ textAlign: "center" }}>
                    {type_FSM_ACC_LedgerDebitCreditData.map((entry, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{entry.accountName}</td>
                        <td>{entry.debit}</td>
                        <td>{entry.credit}</td>
                        <td>
                          <button
                            type="button"
                            className="btn-red"
                            data-placement="view"
                            title="Delete"
                            onClick={() => deleteItem(index)}
                          >
                            <i className="fa fa-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan={2} className="text-center">
                        Balance
                      </td>
                      <td className="text-center">{
                        type_FSM_ACC_LedgerDebitCreditData.reduce((total, entry) => total + Number(entry.debit || 0), 0)
                      }</td>
                      <td className="text-center">{
                        type_FSM_ACC_LedgerDebitCreditData.reduce((total, entry) => total + Number(entry.credit || 0), 0)
                      }</td>
                      <td className="text-center">Diff = {Math.abs(type_FSM_ACC_LedgerDebitCreditData.reduce((total, entry) => total + Number(entry.debit || 0), 0) - type_FSM_ACC_LedgerDebitCreditData.reduce((total, entry) => total + Number(entry.credit || 0), 0))}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
            <div style={{ position: "absolute", bottom: "10px", width: "95%", textAlign: "right" }}>
              <button
                type="button"
                style={{ marginRight: "20px" }}
                className="btn btn-red"
                title="Clear"
                onClick={resetForm}
              >
                <i className="fa fa-trash"></i> Clear
              </button>
              <button
                type="button"
                className="btn btn-primary"
                title="Save"
                onClick={handleSubmit(onSubmit)}
              >
                <i className="fa fa-save"></i> Save
              </button>
            </div>
    </div>
</div>


  <div className="col-md-4" >
  <div style={{
      background: "white",
      padding: "15px 15px",
      minHeight: "500px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center"
    }}>
      <h2>Upload & Save Ledger </h2>
      <br></br>
        <button className="btn btn-warning"  onClick={() => ExportXLSX()} style={{ width: "200px" }} title="sl, accountcode, accountname, vouchertype, chequeorinvoiceno, chequeorinvoicedate, narration, debit, credit, relationalnumber, mirrorvoucherno, companyshortname, transactiondate, isopening">
         <i className="fas fa-cloud-download-alt"></i> Download sample.xlsx
        </button>
        <br></br>
        <input
          type="file"
          onChange={handleFileChange}
          accept=".xlsx"
          ref={fileInputRef} 
          style={{ display: 'none' }} 
        />
        <button className="btn btn-primary"    onClick={handleUploadButtonClick}  style={{ width: "200px" }}> 
         <i className="fas fa-cloud-upload-alt"></i> Upload ledger.xlsx
        </button>
       
        <br></br>
        <button className="btn btn-success" onClick={() => handleSaveLedger()} style={{ width: "200px" }}>
         <i className="fas fa-save"></i>Save Ledger
        </button>
        <br></br>
        <div  style={{display:ledgerExcelUploadeddata.length>0?"block":"none" }}>

          <table>
            <tr> 
              <td  style={{fontSize:"17px"}}>Tolal Uploaded Rows:</td>
              <td  style={{fontSize:"17px", fontWeight:"bold"}}> <span style={{padding:"5px 10px",background:"#d6d7d6", borderRadius:"50%", border:"1px solid #aba7a7"}}> {ledgerExcelUploadeddata.length}</span> </td>
            </tr>
          </table>
          <br></br>
        <button className="btn btn-red" onClick={() =>setLedgerExcelUploadeddata([])} style={{ width: "150px" }}>
         <i className="fa fa-trash"></i>Remove data
        </button>
        </div>
       
    </div>
  </div>
</div>
 </div>
  );
}

export default VoucherEntry;