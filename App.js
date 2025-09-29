import {React} from 'react';
import $ from 'jquery';
import bootstrap from 'bootstrap';
import {HashRouter, Routes, Route, Link} from 'react-router-dom';
import Userlist from './basic/user.js';
import Myproduct from './basic/product.jsx';
import Booklist from './basic/book.jsx';
import Allcustomer from './basic/customer.jsx';
// import Circularbar from './basic/circular.js';
import Allitems from './basic/item.jsx';
import BlogList from './basic/blog.jsx';
import Hook1 from './hooks/hook1.jsx';
import Hook2 from './hooks/hook2.jsx';
import Hook3 from './hooks/hook3.jsx';
import Hook4 from './hooks/hook4.jsx';
import Hook5 from './hooks/hook5.jsx';
import Hook6 from './hooks/hook6.jsx';
import Hook7 from './hooks/hook7.jsx';
import Company from './hooks/company.jsx';
import Hook8 from './hooks/hook8.jsx';
import Hook9 from './hooks/hook9.jsx';
import Hook10 from './hooks/hook10.jsx';
import Api1 from './api/api1.js';
import UserList from './api/userlist.jsx';
import Newuser from './api/newuser.jsx';
import ProductList from './api/productlist.jsx';
import NewProducts from './api/newproduct.jsx';
import EditUser from './api/edituser.jsx';
import EditProduct from './api/editproduct.jsx';
import Myapi3 from './api/api3.js';
import Myapi4 from './api/api4.js';
import Myclass1 from './class/class1';
import Myclass2 from './class/class2';
import Myclass3 from './class/class3';
import Myclass4 from './class/class4';
import Register from './hooks/validation.jsx';
import HomePage from './hooks/homepage.js';
import AddPatchPage from './hooks/AddPatchPage.js';

function App() {
  
    return(
   <HashRouter>

    <ul className="topnav">
                     <li><Link to="/class1" className="mylink"> Myclass-1 </Link></li>
                     <li><Link to="/class2" className="mylink"> Myclass-2 </Link></li>
                     <li><Link to="/class3" className="mylink"> Myclass-3 </Link></li>
                     <li><Link to="/class4" className="mylink"> Myclass-4 </Link></li>
                     <li><Link to="/form1" className="mylink"> Formvalidate-1 </Link></li>
                    <li><Link to="/myuser" className="mylink"> User </Link></li>
                    <li><Link to="/allproduct" className="mylink"> Product </Link></li>
                    <li><Link to="/mycustomer" className="mylink"> Customer </Link></li>
                    <li> <Link to="/mybook" className="mylink">Books </Link></li>
                    <li> <Link to="/myitem" className="mylink">Items </Link></li>
                    <li> <Link to="/blog" className="mylink">Blog </Link></li>
                    <li> <Link to="/hook1" className="mylink">Hook-1 </Link></li>
                    <li> <Link to="/hook2" className="mylink">Hook-2 </Link></li>
                    <li> <Link to="/hook3" className="mylink">Hook-3 </Link></li>
                    <li> <Link to="/hook4" className="mylink">Hook-4 </Link></li>
                    <li> <Link to="/homepage" className="mylink">HomePage</Link></li>
                    {/* <li> <Link to="/circlebar" className="mylink">Circularbar</Link></li> */}
                    {/*<li> <Link to="/hook5" className="mylink">Hook-5 </Link></li>*/}
                   {/* <li> <Link to="/hook6" className="mylink">Hook-6 </Link></li>*/}
                   {/* <li> <Link to="/hook7" className="mylink">Hook-7 </Link></li>*/}
                    {/* <li> <Link to="/Props" className="mylink">Company </Link></li>
                    <li> <Link to="/hook8" className="mylink">Hook-8 </Link></li>
                    <li> <Link to="/hook9" className="mylink">Hook-9 </Link></li>
                    <li> <Link to="/hook10" className="mylink">Hook-10 </Link></li>
                     <li> <Link to="/api1" className="mylink">Api-1 </Link></li> 
                    <li> <Link to="/user" className="mylink">UserList </Link></li>
                    <li> <Link to="/product" className="mylink">Productslist </Link></li>
                    <li> <Link to="/api3/null/null/null" className="mylink">Myapi-3 </Link></li>
                    <li> <Link to="/api4" className="mylink">Myapi-4 </Link></li>  */}
                   
      </ul>
      <Routes>
      <Route exact path="/class1" element={<Myclass1/>} />
      <Route exact path="/class2" element={<Myclass2/>} />
      <Route exact path="/class3" element={<Myclass3/>} />
      <Route exact path="/class4" element={<Myclass4/>} />
      <Route exact path="/form1" element={<Register/>} />
      <Route exact path="/myuser" element={<Userlist/>} />
      <Route exact path="/allproduct" element={ <Myproduct/>} />
      <Route exact path="/mybook" element={<Booklist/>} />
      <Route exact path="/mycustomer" element={<Allcustomer/>} />
      <Route exact path="/myitem" element={<Allitems/>} />
      <Route exact path="/blog" element={<BlogList/>} />
      <Route exact path="/hook1" element={<Hook1/>} />
      <Route exact path="/hook2" element={<Hook2/>} />
      <Route exact path="/hook3" element={<Hook3/>} />
      <Route exact path="/hook4" element={<Hook4/>} />
      <Route exact path="/hook5" element={<Hook5/>} />
      <Route exact path="/homepage" element={<HomePage/>} />
    <Route path="/add-patch" element={<AddPatchPage />} />
  {/* <Route exact path="/circlebar" element={<Circularbar/>} /> */}
      {/*<Route exact path="/hook6" element={<Hook6/>} />
      <Route exact path="/hook7" element={<Hook7/>} />
      <Route exact path="/props" element={<Company/>} />
      <Route exact path="/hook8" element={<Hook8/>} />
      <Route exact path="/hook9" element={<Hook9/>} />
       <Route exact path="/hook10" element={<Hook10/>} />
       <Route exact path="/api1" element={<Api1/>} /> 
      <Route exact path="/user" element={<UserList/>} />
      <Route exact path="/newuser" element={<Newuser/>} />
      <Route exact path="/product" element={<ProductList/>} />
      <Route exact path="/newproduct" element={<NewProducts/>} />
      <Route exact path="/editproduct/:productid" element={<EditProduct/>} />
      <Route exact path="/edituser/:userid" element={<EditUser/>} />
      <Route exact path="/api3/:name/:city/:age" element={<Myapi3/>} />
      <Route exact path="/api4" element={<Myapi4/>} /> */}


      </Routes>
  </HashRouter>
 )
}

export default App;
