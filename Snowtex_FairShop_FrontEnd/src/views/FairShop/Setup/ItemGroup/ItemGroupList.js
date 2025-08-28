import React, { useEffect, useState, useContext, Fragment } from "react";
import DataTable from "react-data-table-component";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import ImageBaseURL from 'src/axios/ImageUrl';
import moment from "moment";
import { Modal, Button } from 'react-bootstrap';
import Select from "react-select";
import $ from "jquery";


function ItemGroupList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

 
  // // ---------------------------------------
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  const [items, setitems] = useState({});
  const [page, setPage] = useState(1);
  const [isdeletePermit,setIsdeletePermit] =useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [filteredItems, setFilteredItems] = useState(items);
  const [showModal, setShowModal] = useState(false);

  const [groupName,setGroupName] = useState(''); 
  const [orderQty,setOrderQty] = useState(0); 
  const [maxOrderTime,setMaxOrderTime] = useState(1);  
  
  
  
  const [categoryData, setCategoryData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState({
     value: 0,
     label: "",
   }); 

   const [itemData, setItemData] = useState([]);
   const [leftItemArray, setLeftItemArray] = useState([]);
   const [rightItemArray, setRightItemArray] = useState([]); 
   const [selectedId, setSelectedId] = useState(0); 
  const countPerPage = 15;


  useEffect(() => {
    let left =$(document).scrollLeft();
    let top =$(document).scrollTop(); 

      getItemList();
      //GetUserDeletepermission();
      loadCategoryOptions(); 
    $(document).scrollLeft(left);
    $(document).scrollTop(top);
  }, [page, leftItemArray]);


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


  const getItemList = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    await instance
      .get("fsm_item/GetGroup")
      .then((res) => {
       
        setitems(res.data.res);
        setFilteredItems(res.data.res); 
        console.log(res.data.res);
      })
      .catch((err) => {
        setitems({});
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

  const columns = [
    {
      name: "SL",
      width:'3%',
      cell: (row, index) => index + 1,
      right:true
    },
    {
      name: "GroupName",
      selector: "GroupName",
      sortable: true,
    }
    ,{
      name: "CreatedOn",
      selector: "CreatedOn",
      sortable: true,
    },{
      name: "Group Category",
      selector: "ItemGroupName",
      sortable: true,
    },{
      name: "Order Qty",
      selector: "OrderQty",
      sortable: true,
    },
    {
      name: "Max Order Time",
      selector: "MaxOrderTime",
      sortable: true,
    },
    //MaxOrderTime 
    {
      name: "Details",
      selector: (row) => {
        // Parse the Details column to count the number of items
        try {
          const detailsArray = JSON.parse(row.Details);
          return `${detailsArray.length} items`;  // Show the count of items
        } catch (error) {
          return "Invalid details";  // Handle any parsing errors
        }
      },
      sortable: true,
    },
    {
      name: "Action",
      width: "150px",
      right: true,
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
             

            </li>
          </ul>
        </div>
      ),
    },
  ];

  const handleDelete = (row) => {
   const data =  {
      id: row.Id, 
      group_Details: [
      ]
    }

    var finaldata = { ...data, ...globalValue }; 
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
                  .post("fsm_item/DeleteItemGroup", JSON.stringify(finaldata))
                  .then((res) => getItemList())
                  .catch((error) => console.log(error))
                  .finally(toast.success("SuccessFully Deleted"));
                   onClose();
              }
            }
            >
              Yes, Delete it!
            </button>
          </div>
        );
      },
    });
  };



const handleSearch = (event) => {
  const searchValue = event.target.value.toLowerCase();
  setSearchTerm(searchValue);
  const filteredData = items.filter(item =>
    item.GroupName.toLowerCase().includes(searchValue) ||
    item.CreatedOn.toLowerCase().includes(searchValue) ||
    (item.Details && JSON.parse(item.Details).some(detail =>
      detail.ItemName.toLowerCase().includes(searchValue)
    ))
  );
  setFilteredItems(filteredData);
};


const handleClose = () => {
  setShowModal(false);
 
};



const loadCategoryOptions = () => {
  instance
    .post(
      `common/getdropdownpermitcalltype/fsm_item_groups/${globalValue.userid}/0`
    )
    .then((res) => {
      setCategoryData(res.data.res);
    });
};
const loadProductItem = async (value) => {
  const res = await instance.get(`FSM_Item/GetProductItem?groupId=${value}`);
  setItemData(res.data.res);
  setLeftItemArray(res.data.res);
  setRightItemArray([]);
};
 

const addNewGroup = () => {
  setGroupName('') ; 
  setOrderQty(1) ; 
  setMaxOrderTime(1); 
  setSelectedId(0);
  setShowModal(true)
  setLeftItemArray([]);
  setRightItemArray([]); 
  setSelectedCategory({value: 0, label: "" }); 
};

const selectItem = (item, side) => {
  if (side === 1) {
    // Move item to rightItemArray and remove it from leftItemArray
    setRightItemArray((prevRight) => [...prevRight, item]);
    setLeftItemArray((prevLeft) =>
      prevLeft.filter((leftItem) => leftItem.ItemId !== item.ItemId)
    );
  } else if (side === 2) {
    // Move item to leftItemArray and remove it from rightItemArray
    setLeftItemArray((prevLeft) => [...prevLeft, item]);
    setRightItemArray((prevRight) =>
      prevRight.filter((rightItem) => rightItem.ItemId !== item.ItemId)
    );
  }
};


const handleSave = () => {
  const data = {
    id: selectedId,
    groupName: groupName,
    orderQty: orderQty,
    maxOrderTime: maxOrderTime,
    ItemGroupId:selectedCategory.value, 
    group_Details: rightItemArray 
  }
  var fdata = { ...data, ...globalValue };

  if(groupName ==''){
    toast.warning('Please Add Group Name.') ; 
  }
  else if(selectedCategory.value==0){
    toast.warning('Please Product Category.') ; 
  }else if(rightItemArray.length<1){
    toast.warning('Please Select at least two Products.') ; 
  }else{

        if(selectedId>0){
                instance
            .post(
              `FSM_Item/UpdateItemGroup`,JSON.stringify(fdata)  
            )
            .then((res) => {
              if(parseInt(res.data.res.resultID)>0){
                toast.success(res.data.res.message) ; 
                setShowModal(false);
                getItemList();
              }else{
                toast.warning(res.data.res.message) ; 
              }
            });
        }else{
                instance
                .post(
                  `FSM_Item/SaveItemGroup`,JSON.stringify(fdata)  
                )
                .then((res) => {
                  if(parseInt(res.data.res.resultID)>0){
                    toast.success(res.data.res.message) ; 
                    setShowModal(false);
                    getItemList();
                  }else{
                    toast.warning(res.data.res.message) ; 
                  }
                });
        }
  }
  console.log(fdata)
  };

  const handleEdit = async (row) => {
    setSelectedId(row.Id);
    setGroupName(row.GroupName);
    setOrderQty(row.OrderQty)
    setMaxOrderTime(row.MaxOrderTime)
  
     console.log('row',row);

    const rightItems = JSON.parse(row.Details);
   
    setSelectedCategory({ value: row.ItemGroupId, label: row.ItemGroupName });
    // Wait for the loadProductItem to complete
    await loadProductItem(row.ItemGroupId);
    // Filter leftItemArray to remove items that exist in rightItemArray
    setLeftItemArray((prevLeftItems) =>
      prevLeftItems.filter(
        (leftItem) => !rightItems.some((rightItem) => parseInt(rightItem.ItemId) === parseInt(leftItem.ItemId))
      )
    );
    setRightItemArray(rightItems);
    setShowModal(true);
    console.log(selectedId);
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
              onClick={() => addNewGroup()} 
            >
              <i className="fa fa-plus-circle"></i> Add New Item Group
            </button>
          </div>
      
          <div className="col-md-10">
            <ul className="list-inline m-0 float-right">
              <li className="list-inline-item">
                {/* <label>Search text... </label> */}
              </li>
              <li className="list-inline-item">
                  <input
                  type="text"
                  className="form-control p-4"
                  style={{ marginBottom: '10px',  width:"400px"}} 
                  id="search"
                  name="Search"
                  placeholder="Search here........................"
                  value={searchTerm}
                  onChange={handleSearch} 
                  />
              </li>
         
            </ul>
          </div>
       
        </div>
        <br />
 
        {filteredItems.length > 0 ? (
        <DataTable
          title="Item List"
          columns={columns}
          data={filteredItems} // Use filteredItems instead of items
          highlightOnHover
          pagination
          paginationTotalRows={filteredItems.length}
          paginationPerPage={15}
          paginationComponentOptions={{
            noRowsPerPage: true,
          }}
          customStyles={customStyles}
          noHeader={true}
        />
      ) : (
        <LoaderBar />
      )}
        <br />

        <Modal show={showModal} onHide={handleClose} dialogClassName=" custom-modal-width"  style={{ minWidth: '900px' }}>
        <Modal.Header closeButton>
          <Modal.Title>Add Product Group</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <div className="row">
                   
                      <div className="col-md-4">
                        <div className="row form-group">
                        <label
                        className="col-md-12  required pull-left"

                        >
                        Group Category 
                        </label>
                        <div className="col-md-12">
                        <Select
                        styles={{
                        menu: (provided) => ({
                        ...provided,
                        zIndex: 9999,
                        }),
                        }}
                        options={categoryData ? categoryData : []}
                        onChange={(val) => {

                        setSelectedCategory({
                        label: val.label,
                        value: val.value,
                        });
                         loadProductItem(val.value);  

                        }}
                        value={{
                        label: selectedCategory.label || "",
                        value: selectedCategory.value || 0,
                        }}
                        />
                        </div>
                        </div>
                        </div>
                        <div className="col-md-4">
                          <div className="row form-group">
                          <label className="col-md-12  required pull-left" >
                          Group name
                          </label>
                          <div className="col-md-12">

                          <input
                          type="text"
                          className="form-control p-4"
                          style={{ marginBottom: '10px',  width:"100%", height:"35px"}} 
                          id="Groupname"
                          name="Groupname"
                          placeholder="Group name"
                          value={groupName}
                          onChange={(e) => setGroupName(e.target.value)}  
                          />
                          </div>

                          </div>
                      </div>

                      <div className="col-md-2">
                          <div className="row form-group">
                          <label className="col-md-12  required pull-left" >
                          Order Qty
                          </label>
                          <div className="col-md-12">

                          <input
                          type="number"
                          className="form-control p-4"
                          style={{ marginBottom: '10px',  width:"100%", height:"35px"}} 
                          id="orderQty"
                          name="orderQty"
                          placeholder="Order Qty"
                          value={orderQty}
                          onChange={(e) => setOrderQty(e.target.value)}  
                          />
                          </div>

                          </div>
                      </div>

                      
                      <div className="col-md-2">
                          <div className="row form-group">
                          <label className="col-md-12  required pull-left" >
                          Max Order Time
                          </label>
                          <div className="col-md-12">

                          <input
                          type="number"
                          className="form-control p-4"
                          style={{ marginBottom: '10px',  width:"100%", height:"35px"}} 
                          id="maxOrderTime"
                          name="maxOrderTime" 
                          placeholder="Max Order Time"
                          value={maxOrderTime}
                          onChange={(e) => setMaxOrderTime(e.target.value)}  
                          />
                          </div>

                          </div>
                      </div>


            </div>
          </div>

 {/* //Details Item  */}

          <div>
             <table className="table-1" style={{width:"100%", fontSize:"15px;"}}>
              <thead>
                <tr>
                  <th>From</th>
                  <th></th>
                  <th>To</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                    <td style={{ width: "48%", borderRight: "1px solid #ccc", textAlign: "left" }}>
                      <div style={{overflow:"auto", maxHeight:"500px"}}>
                      {leftItemArray && leftItemArray.length > 0 ? (
                  <ul style={{ listStyleType: "none", padding: 0 }}>
                  {leftItemArray.map((item) => (
                  <li
                  key={item.Id}
                  style={{
                  padding: "8px 8px",
                  borderBottom: "1px solid #ccc",
                  cursor: "pointer",
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#ccd1d1 ")}
                  onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                  onClick={() => selectItem(item, 1)}
                  >
                  {item.ItemName}
                  </li>
                  ))}
                  </ul>
                  ) : (
                    <>
                        <div style={{textAlign:"center"}}>
                        <span>No items available</span>
                        <br></br>
                        <span>Please Select Item Category To load Item.  </span>
                        </div>
                       
                        </>
                  )}
                      </div>
          
                  </td>
                <td style={{width:"4%"}}>
                <i class="fa fa-fw fa-angle-double-right"></i> <br></br>
                <i class="fa fa-fw fa-angle-double-left"></i>

                </td>

                  <td style={{ width: "48%", borderLeft: "1px solid #ccc", textAlign: "left" }} >
                      <div style={{overflow:"auto", maxHeight:"500px"}}>
                          {rightItemArray && rightItemArray.length > 0 ? (
                      <ul style={{ listStyleType: "none", padding: 0 }}>
                      {rightItemArray.map((item) => (
                      <li
                      key={item.Id}
                      style={{
                      padding: "8px 8px",
                      borderBottom: "1px solid #ccc",
                      cursor: "pointer",
                      }}
                      onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#ccd1d1 ")}
                      onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                      onClick={() => selectItem(item, 2)} 
                      >
                      {item.ItemName}
                      </li>
                      ))}
                      </ul>
                      ) : (
                        <>
                        <div style={{textAlign:"center"}}>
                        <span>No items available</span>
                        <br></br>
                        <span>Please Select Atleast two Items From Left.  </span>
                        </div>
                       
                        </>
                      )}
                       </div>
                  </td>
                </tr>
              </tbody>

             </table>
          </div>
        </Modal.Body>
        <Modal.Footer>
        
            <Button variant="danger" onClick={handleClose}> 
                Close
            </Button>
            <Button variant="primary" onClick={handleSave}> 
                Save 
            </Button>
        </Modal.Footer>
      </Modal>




      </div>
    </Fragment>
  );
}

export default ItemGroupList; 
