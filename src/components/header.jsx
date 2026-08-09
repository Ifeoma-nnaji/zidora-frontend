// import { Link } from "react-router-dom";

// export function Navbar({ cart = []}) {
//   let totalQuantity = 0;

//   cart.forEach((cartItem) => {
//     totalQuantity += cartItem.quantity
//   })

//   return (
//     <div className="header">
//       <div className="left-section">
//         <Link to="/" className="header-link">
//        <img className="logo" src="images/zidora-logo.jpeg" />
//         <h1>Zidora Naturals</h1>
//        </Link>
//        </div>

//       <div className="middle-section">
//         <Link to="/">Home</Link>
//          </div>

//         <div>
//             <Link to="/shop">Categories</Link>
//             </div>
        

//         <div>
//             <Link to="/blog">Wellness Journal</Link>
//             </div>
       

//         <div>
//             <Link to="/about">About</Link>
//         </div>
       
//               <div className="middle-section">
//         <input className="search-bar" type="text" placeholder="Search" />

//         <button className="search-button">
//           <img className="search-icon" src="images/icons/search-icon.png" />
//         </button>
//       </div>

     
     
//      <Link className="cart-link header-link" to="/checkout">
//           <img className="cart-icon" src="images/icons/cart-icon.png" />
//           <div className="cart-quantity">{totalQuantity}</div>
//           <div className="cart-text">Cart</div>
//             <button>Cart (0)</button>
//         </Link>
     
    

