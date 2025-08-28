import React, { useEffect, useState, useContext, Fragment } from 'react';
import DataTable from 'react-data-table-component';
import moment from "moment";
import "react-toastify/dist/ReactToastify.css";
import 'font-awesome/css/font-awesome.min.css';
import { useHistory } from 'react-router';
import './User.css';
import instance from 'src/axios/axiosHeader';
import LoaderBar from 'src/reusable/LoaderBar';
import { confirmAlert } from 'react-confirm-alert';
import { toast } from 'react-toastify';
import ToastLoad from 'src/reusable/ToastLoad';
import GlobalValue from 'src/GlobalValue';
import $ from "jquery";
import './User.css';

function UserList() {
    const globalValue = useContext(GlobalValue);
    console.log(globalValue);
    const history = useHistory();
    //console.log(history.location.pathname);
    const AddNew = () => {
        history.push('/security/usermanagement/create-user');
    }

    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem" };
    // // ---------------------------------------

const [isdeletePermit,setIsdeletePermit] =useState(null);

    const [users, setUsers] = useState({});
    const [page, setPage] = useState(1);

    const Search = (e) => {
        var param = $('#search').val() === undefined ? 0 : $('#search').val();
        e.preventDefault();
        var data = {
            'skip': ((page - 1) * countPerPage) + 1,
            'take': page * countPerPage,
        };

        //console.log(param)

        instance.post('UserInfos/GetAll/?param1=' + param, data).then(res => {
            setUsers(res.data.res);
            //  console.log(res.data.res);
        }).catch(err => {
            setUsers({});
        })
    }
    const countPerPage = 15;

    useEffect(() => {
        getUserList();
GetUserDeletepermission();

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
 "Common/get_user_delete_permission",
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


    const getUserList = async () => {

        var data = {
            'skip': ((page - 1) * countPerPage) + 1,
            'take': page * countPerPage,
        };


        await instance.post('UserInfos/GetAll/?param1=' + 0, data).then(res => {
            setUsers(res.data.res);
            //  console.log(res.data.res);
        }).catch(err => {
            setUsers({});
        })
    }
    const customStyles = {
        title: {
            style: {
                fontSize: '15px',

            }
        },
        rows: {
            style: {
                minHeight: '20px',// override the row height

            }
        },
        headCells: {
            style: {
                //fontSize: "12px", shahir
                fontSize: "12px",
                fontWeight: "300",
                textTransform: "uppercase",
                backgroundColor: "#3c8dbc",
                color: "#FFF",

                // paddingLeft: '0 8px'
            },
        },
        cells: {
            style: {
                fontSize: '13px',

                //paddingLeft: '0 8px',
            },
        },
    };

    // ---------------------------------------

    const columns = [
        // {
        //   name: "SL",
        //   width:"50px",
        //   cell: (row, index) => index + 1,
        //   right:true
        // },
        {
            name: 'Action',
            width: '150px',
            center:true,
            selector: row => (
                <div className="pull-right">
                    <ul className="list-inline m-0">
                        <li className="list-inline-item">
                            <button className="btn btn-success btn-sm rounded-0" onClick={() => handleEdit(row)} type="button" data-toggle="tooltip" data-placement="top" title="Edit"><i className="fa fa-edit fa-2x"></i></button>
                        </li>
                        <li className="list-inline-item">
                        {isdeletePermit===true && (
                            <button className="btn btn-danger btn-sm rounded-0" onClick={() => handleDelete(row)} type="button" data-toggle="tooltip" data-placement="top" title="Delete" ><i className="fa fa-trash fa-2x"></i></button>
                            )}
                        </li>
                    </ul>
                </div>
            )
        },
        {
            name: 'User Name',
            selector: 'username',
            width:"150px",
            center:true,
            sortable: true
        },
        {
            name: 'Full Name',
            selector: 'fullname',
            width:"200px",
            sortable: true
        },
        {
            name: 'EmployeeID',
            selector: 'employeeid',
            width:"120px",
            center:true,
            sortable: true
        },
        {
            name: 'DOJ',
            selector: row => (row.doj == null ? "" : moment(row.doj).format("DD-MM-yyyy")),
            center:true,
            sortable: true,

        },
        {
            name: 'User Type',
            selector: 'typename',
            width:"120px",
            sortable: true
        },
        {
            name: 'Company Permit',
            selector: 'companydetails',
            width:"150px",
            style:{backgroundColor:"#64c785",color:"#fff",fontWeight:"bold"},
            center:true,
            sortable: true
        },
        {
            name: 'Store Permit',
            selector: 'storedetails',
            width:"150px",
            style:{backgroundColor:"#958a55bf",color:"#fff",fontWeight:"bold"},
            center:true,
            sortable: true
        },
        {
            name: 'Designation',
            selector: 'designationname',
            width:"150px",
            sortable: true
        },
        {
            name: 'Line',
            selector: 'linename',
            width:"100px",
            sortable: true
        },
        {
            name: 'Floor',
            selector: 'floorname',
            width:"100px",
            sortable: true
        },
        {
            name: 'Sub Section',
            selector: 'subsectionname',
            width:"150px",
            sortable: true
        },
        {
            name: 'Section',
            selector: 'sectionname',
            width:"150px",
            sortable: true
        },
        {
            name: 'Department',
            selector: 'departmentname',
            width:"150px",
            sortable: true
        },
        {
            name: 'Unit',
            selector: 'unitname',
            width:"150px",
            sortable: true
        },
        {
            name: 'Company',
            selector: 'companyname',
            width:"150px",
            sortable: true
        }
    ];

    const handleDelete = row => {

        var finaldata = { ...row, ...globalValue }
        confirmAlert({
            customUI: ({ onClose }) => {
                return (
                    <div className='alert alert-success'>
                        <h1>Are you sure?</h1>
                        <p>You want to delete this record?</p>
                        <button className="btn btn-danger" onClick={onClose}>No</button>
                        {' '}
                        {' '}
                        <button className="btn btn-success"
                            onClick={() => {
                                instance.post('UserInfos/Delete', JSON.stringify(finaldata))
                                    .then(res =>
                                        getUserList()
                                    )
                                    .catch(error => console.log(error))
                                    .finally(toast.success("SuccessFully Deleted"));
                                onClose();
                            }}
                        >
                            Yes, Delete it!
                        </button>
                    </div>
                );
            }
        });

    }
    const handleEdit = row => {
        const id = row.id
        history.push({
            pathname: '/security/usermanagement/edit-user/' + id,
            state: { detail: row }
        });
    }

    return (
        <Fragment>
            <ToastLoad />
            <div className="GridDiv" id="GridDiv">
                <div className="row">
                    <div className="col-md-2">
                        <button id="btnAddNew" className="btn btn-primary" type="button" onClick={AddNew} >
                            <i className="fa fa-plus-circle"></i>   Add New
                        </button>
                    </div>

                    <div className="col-md-8 offset-sm-2 ">
                        <ul className="list-inline m-0 float-right" >
                            <li className="list-inline-item">
                                <label >FullName or UserName or EmployeeID:</label>
                            </li>
                            <li className="list-inline-item">
                                <input type="text" style={inputStyle} id="search" name="Search" placeholder="Search  here...!!!" />
                            </li>
                            <li className="list-inline-item ">
                                <button type="button" onClick={Search} className="btn btn-info" data-toggle="tooltip" data-placement="Search" title="Search" ><i className="fa fa-search"> </i></button>
                            </li>
                        </ul>
                    </div>
                    <div className="col-md-2"></div>
                </div>
                <br />
                {users.items
                    ? (
                        <DataTable
                            columns={columns}
                            data={users.items}
                            highlightOnHover
                            pagination
                            paginationServer
                            paginationTotalRows={users.totalCount}
                            paginationPerPage={countPerPage}
                            // touchScrollEnabled={true}
                            paginationComponentOptions={{
                                noRowsPerPage: true
                            }}
                            onChangePage={page => setPage(page)}
                            customStyles={customStyles}
                            noHeader={true}
                        />

                    ) :
                    (
                        <LoaderBar />
                    )
                }
                <br />
            </div>

        </Fragment>
    )
}



export default UserList;
