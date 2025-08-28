import React, { useState, useRef ,  useEffect, useContext } from 'react';
import instance from "src/axios/axiosHeader"; 
import GlobalValue from "src/GlobalValue";   
import { Link } from 'react-router-dom';
import MemberInfo from './MemberInfo'; 
import ToastLoad from "src/reusable/ToastLoad";

function AddToCart() {
  const key = 'membershipno'; 
  const globalValue = useContext(GlobalValue);
  const [cartItemCount, setCartItemCount] = useState(0);
  const [memberObj, setMemberObj] = useState({}); 
  const [totalAmount, setTotalAmount] = useState(0);
  const cartCountRef = useRef(null);
  const cartAmountRef = useRef(null);
  const [items, setitemlist] = useState([]);  
  const [selectedCategoryId, setSelectedCategoryId] = useState(0); 


  const [cart, setCart] = useState({});

  useEffect(() => {
    try {
      const cartString = localStorage.getItem('cart');
      if (cartString) {
        const jeson = JSON.parse(cartString);
        setCart(jeson);  
        const length = Object.keys(jeson).length;
        animateValueChange(cartCountRef.current,length, true); 
        let totalAmount = 0;
            for (const key in jeson) {
              const item = jeson[key];
              const rate = item.rate || 0;
              const quantity = item.quantity_ || 0;
              totalAmount += rate * quantity;
            }
        animateValueChange(cartAmountRef.current, totalAmount.toFixed(2), false); 
        setCartItemCount(length);
        setTotalAmount(totalAmount);
      }
      debugger; 
      // set setMemberObj 
      const membershipno = localStorage.getItem('membershipno'); 
      if (membershipno) {
        const jeson = JSON.parse(membershipno);
        setMemberObj(jeson);  
      }
    } catch (error) {
      setCart({}); 
    }
    GetFSMItemWithSalesRate(); 
  }, []);

const GetFSMItemWithSalesRate = ()=>{
  const membershipno =  JSON.parse(localStorage.getItem(key));
  debugger;
  const user = globalValue; 
   instance .post( `FpcApps/GetFSMItemWithSalesRate/3/0/${membershipno.id}/0`)  
  .then((res) => {
    debugger;
     console.log(res.data.res); 
     setSelectedCategoryId(0) ; 
     setitemlist(res.data.res); 
  });
}

const renderCategories = () => {
  return (
    <div style={{ display: 'flex', overflowX: 'auto', marginBottom: '20px' }}>
        <button
          key={0}
          style={{
            marginRight: '10px',
            padding: '10px 20px',
            backgroundColor: selectedCategoryId === 0 ? '#4CAF50' : '#ddd',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            color:selectedCategoryId=== 0 ? 'white' : 'black'
          }}
          onClick={() => setSelectedCategoryId(0)} 
        >
        All ({items.reduce((acc, group) => acc + group.itemList.length, 0)})
        </button> 

      {items.map((group) => (
        <button
          key={group.itemgroupid}
          style={{
            marginRight: '10px',
            padding: '10px 20px',
            backgroundColor: group.itemgroupid === selectedCategoryId ? '#4CAF50' : '#ddd',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            color:group.itemgroupid === selectedCategoryId ? 'white' : 'black'
          }}
          onClick={() => setSelectedCategoryId(group.itemgroupid)}
        >
          {group.itemgroupname} ({group.itemList.length})
        </button>
      ))}
    </div>
  );
};



const renderProducts = () => {
  const currentGroup = selectedCategoryId > 0?  items.find(group => group.itemgroupid === selectedCategoryId): 
  {
    itemgroupid: 0,
    itemgroupname: "All",
    itemList: items.flatMap(group => group.itemList) 
  }
  ;

  if (!currentGroup || currentGroup.itemList.length === 0) {
    return <p>No products found in this category.</p>;
  }
  return (
    <div className="products-container" style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' , lineHeight:"1.4em", fontSize:"1em"}}>
      {currentGroup.itemList.map((item) => (
            ((item.maxOrderQty>0  && item.alreadyOrderedQty<item.maxOrderQty) || item.maxOrderQty==0 )      && (
                    <div 
                    key={item.value}
                    className="product"
                    style={{
                      border: '1px solid #ccc',
                      padding: '10px',
                      width: '220px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      background:"white",
                      // boxShadow:"0px 0px 4px #ccc"
                    }}
                  >
                    <img
                      src={`data:image/jpeg;base64,${item.productImagebase64}`}
                      alt={item.label}
                      style={{ width: '100%', height: '150px', objectFit: 'cover', marginBottom: '10px' }}
                    />
                    <p style={{ fontSize: '1.1rem', margin: '5px 0' , textAlign:"center", fontWeight:"500"}}>
                      {item.label.length >30 ? item.label.substring(0, 30) + '..' : item.label}
                      
                      </p>
                    <span style={{ fontSize: '1.1rem',  color:"#ff4d06", fontWeight:"500" }}>Stock: {item.quantity} {item.description}</span>
                     {/* <p style={{color:"maroon", textShadow:"0px 0px 1px black", padding:"0px"}}>{item.itemgroupname}</p> */}

                    {/* <p style={{ fontWeight: 'bold' }}>Price: Tk. {item.rate}</p>  rgb(223 71 11)*/}
                 <span style={{ fontWeight: 'bold', lineHeight:"1.5em"}}>Price: Tk. <b style ={{ fontSize:"1.1em"}}>{item.rate}</b> 
                    <br></br>   <strike style ={{color:"rgb(240, 92, 7)", fontSize:".9em"}} >Tk.{item.localrate}</strike>  {(((item.localrate-item.rate)*100)/item.localrate).toFixed(0)}%  </span>

                    {!cart[item.code] ? (
                      <button
                        onClick={() => addToCart(item, item.limitqty > 0 ?item.limitqty:1)}  
                        className="btn btn-info" 
                        style={{ cursor: "pointer" }}
                      >
                        <i className="fa fa-shopping-cart"></i> Add to Cart 
                      </button>
                    ) : (
                      <div style={{ fontSize: '24px' }}>
                          <i className="fa fa-check-circle text-success" ></i>
                        </div>
                    )}
                  </div>
             ) 
      ))}
    </div>
  );
}; 


  const animateValueChange = (container, newValue, useSlide = true) => {
    if (!container) return;
    const wrapper = container.querySelector('.number-wrapper') || container;
    if (useSlide) {
      const oldSpan = wrapper.querySelector('span.current');
      const newSpan = document.createElement('span');
      newSpan.textContent = newValue;
      newSpan.classList.add('slide-up', 'current');
      newSpan.style.position = 'absolute';
      newSpan.style.left = '0';
      if (oldSpan) {
        oldSpan.classList.remove('current');
        oldSpan.classList.add('slide-down');
        oldSpan.style.position = 'absolute';
        oldSpan.style.left = '0';
      } 
      wrapper.appendChild(newSpan);
      setTimeout(() => {
        if (oldSpan && oldSpan.parentNode === wrapper) {
          wrapper.removeChild(oldSpan);
        }
        newSpan.classList.remove('slide-up');
        newSpan.style.position = 'static';
      }, 1000);
    } else {
      const span = container.querySelector('span.current');
      if (span) {
        span.style.opacity = 0;
        setTimeout(() => {
          span.textContent = newValue;
          span.style.opacity = 1;
        }, 150);
      }
    }
  };

  const AmontCount = (price) => {
    setCartItemCount(prev => {
      const newCount = prev + 1;
      animateValueChange(cartCountRef.current, newCount, true);
      return newCount;
    });
    setTotalAmount(prev => {
      const newAmount = prev + price;
      animateValueChange(cartAmountRef.current, newAmount.toFixed(1), false);
      return newAmount;
    });
  };


  const addToCart = (item, qty) => {
    setCart((prevCart) => {
      const updatedCart = { ...prevCart };
      if (updatedCart[item.code]) {
        updatedCart[item.code].quantity_ = qty;
        updatedCart[item.code].totalPrice = updatedCart[item.code].quantity_ * item.rate;
      } else {
        updatedCart[item.code] = {
          ...item, 
          name: item.label,
          rate: item.rate,
          quantity_: qty, 
          totalPrice: item.rate,
        };
        AmontCount(item.rate*qty);  
      }
      localStorage.setItem('cart', JSON.stringify(updatedCart)); 
      return updatedCart;
    });
    console.log(cart); 
  };

  return (
    <div>
            <ToastLoad />
      <MemberInfo member={memberObj} /> 
     <div style={{marginBottom:"15px"}}></div>
    {renderCategories()}
    {renderProducts()} 

          <Link
           to={Object.keys(cart).length > 0 ? "/fairshop/transaction/cart-list" : "#"}
           style={{
             textDecoration: "none",
             cursor: Object.keys(cart).length > 0 ? "pointer" : "not-allowed", 
             color: Object.keys(cart).length > 0 ? "blue" : "gray",
             pointerEvents: Object.keys(cart).length > 0 ? "auto" : "none",
           }}
           >
         <div className="cart-info" style={{ marginTop: '20px' }}>
        <div
          className="cart-count"
          ref={cartCountRef}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'left',
            paddingLeft: '5px',
            position: 'relative'
          }}
        >
     
          <i className="fa fa-shopping-cart"  style={{ marginRight: '5px' , color:"#f96e08"}}></i>
          <span
            className="number-wrapper"
            style={{
              position: 'relative',
              display: 'inline-flex',
              justifyContent: 'center',
              alignItems: 'center',
              minWidth: '20px'
            }}
          >
            <span className="current">{cartItemCount}</span>
          </span>
        </div>
        <div
          className="cart-amount"
          ref={cartAmountRef}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'left',
            paddingLeft: '5px',
            position: 'relative'
          }}
        >
          <span className="symbol" style={{ width: '20%', textAlign: 'right' }}>
            &#2547;
          </span>
          <span style={{ width: '49%', textAlign: 'left', position: 'relative' }}>
            <span className="current">{totalAmount.toFixed(2)}</span>
          </span>
        </div>
      </div>    
         </Link>
    </div>
  );
}

export default AddToCart;




