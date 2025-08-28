import React, { useEffect, useState, useContext, Fragment } from "react";
import DataTable from "react-data-table-component";
import moment from "moment";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import $ from "jquery";

function StoreList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const AddNew = () => {
    history.push("/fairshop/setup/store/create-store");
  };

  // // ---------------------------------------
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  const [stores, setstores] = useState({});
  const [page, setPage] = useState(1);
  const [isdeletePermit,setIsdeletePermit] =useState(null);

  const countPerPage = 15;

  const Search = (e) => {
    var param = $("#search").val() === undefined ? 0 : $("#search").val();
    e.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    //console.log(param)

    instance
      .post("fsm_store/getall/?param1=" + param, data)
      .then((res) => {
        setstores(res.data.res);
      })
      .catch((err) => {
        setstores({});
      });
  };

  useEffect(() => {
    let left =$(document).scrollLeft();
    let top =$(document).scrollTop(); 
    
      getStoreList();
      GetUserDeletepermission();

    $(document).scrollLeft(left);
    $(document).scrollTop(top);
  }, [page]);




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


  const getStoreList = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    // console.log(data)
debugger;
    await instance
      .post("fsm_store/getall", data)
      .then((res) => {
        debugger;
        setstores(res.data.res);
        //console.log(res.data.res);
      })
      .catch((err) => {
        setstores({});
      });
  };
  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "20px", // override the row height
      },
    },
    headCells: {
      style: {
        fontSize: "10px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
        // paddingLeft: '0 8px'
      },
    },
    cells: {
      style: {
        fontSize: "13px",
        //paddingLeft: '0 8px',
      },
    },
  };

  // ---------------------------------------

  const columns = [
    {
      name: "SL",
      width:'3%',
      cell: (row, index) => index + 1,
      right:true
    },
    {
      name: "Code",
      selector: "groupcode",
      sortable: true,
    },
    {
      name: "Short Name",
      selector: "storeshortname",
      sortable: true,
    },
    {
      name: "Name",
      selector: "storename",
      sortable: true,
    },
    {
      name: "Bangla Name",
      selector: "storebnname",
      sortable: true,
    },
    {
      name: "Address",
      selector: "storeaddress",
      sortable: true,
    },
    {
      name: "Bangla address",
      selector: "storebnaddress",
      sortable: true,
    },
    {
      name: "Mobile no",
      selector: "storemobileno",
      sortable: true,
    },
    {
      name: "Phone no",
      selector: "storephoneno",
      sortable: true,
    },
    {
      name: "Email",
      selector: "storeemailid",
      sortable: true,
    },
    {
      name: " Website",
      selector: "storewebsite",
      sortable: true,
    },
    {
      name: "logo",
      selector: "storelogo",
      sortable: true,
    },
    {
      name: "Parent",
      selector: "parentname",
      sortable: true,
    },
    // {
    //   name: "Hierarchy",
    //   selector: "powername",
    //   sortable: true,
    // },
    {
      name: "Lock Date",
      //selector: "lockdate",
      selector:row => (moment(row.lockdate).format("DD-MM-yyyy")),
      sortable: true,
    },
    {
      name: "Join Date",
      //selector: "jointdate",
      selector:row => (moment(row.jointdate).format("DD-MM-yyyy")),
      sortable: true,
    },
    {
      name: "Termination Date",
      //selector: "terminatedate",
      selector:row => (row.terminatedate == null ? "" : moment(row.terminatedate).format("DD-MM-yyyy")),
      sortable: true,
    },
    {
      name: "Action",
      width: "20",
      right: true,
      selector: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            <li className="list-inline-store">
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
            <li className="list-inline-store">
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
                  .post("fsm_store/delete", JSON.stringify(finaldata))
                  .then((res) => getStoreList())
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
    const id = row.id;
    history.push({
      pathname: "/fairshop/setup/store/edit-store/" + id,
    });
  };
  return (
    <Fragment>
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        <div className="row">
          <div className="col-md-2">
            <button
              id="btnAddNew"
              className="btn btn-primary"
              type="button"
              onClick={AddNew}
            >
              <i className="fa fa-plus-circle"></i> Add New
            </button>
          </div>
          <div className="col-md-8 offset-sm-2 ">
            <ul className="list-inline m-0 float-right">
              <li className="list-inline-item">
                <label> Name :</label>
              </li>
              <li className="list-inline-item">
                <input
                  type="text"
                  className="form-control p-4"
                  style={inputStyle}
                  id="search"
                  name="Search"
                  placeholder="Search  here...!!!"
                />
              </li>
              <li className="list-inline-item ">
                <button
                  type="button"
                  className="btn btn-info"
                  onClick={Search}
                  data-toggle="tooltip"
                  data-placement="Search"
                  title="Search"
                >
                  <i className="fa fa-search"></i>
                </button>
              </li>
            </ul>
          </div>
          <div className="col-md-2"></div>
        </div>
        <br />
        {stores.items ? (
          <DataTable
            title="Store List"
            columns={columns}
            data={stores.items}
            options={{
              filtering: true,
              selection: true,

              paging: false,

              headerStyle: {
                position: "sticky",
                top: "0",
                backgroundColor: "#3c8dbc",
                color: "#fff",
                height: 10,

                fontSize: "12px",
                textAlign: "center",
              },
              cellStyle: {
                position: "sticky",
                color: "#000000",
                height: 25,
                textAlign: "center",
                fontWeight: "boalder",
              },
              rowStyle: {
                height: 25,
                padding: 2,
              },

              width: "600px",
              maxBodyHeight: "600px",
              overflowY: "inherit",
              overflowX: "inherit",
              actionsColumnIndex: -1,
              addRowPosition: "first",
            }}
            highlightOnHover
            pagination
            paginationServer
            paginationTotalRows={stores.totalCount}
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
        <br />
      </div>
    </Fragment>
  );
}

export default StoreList;
