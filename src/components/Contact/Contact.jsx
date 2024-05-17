import React,{useState} from "react";
import './Contact.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faInstagram, faLinkedinIn, faWhatsapp,faTwitter } from '@fortawesome/free-brands-svg-icons';
import emailjs from "emailjs-com";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



const Contact=()=>{
  const [isMessageSent, setIsMessageSent] = useState(false);
   // for sending email through emailjs 
   // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission behavior


    // Send email using EmailJS
    emailjs.sendForm('service_hf5j4hv', 'template_8xf63i9', e.target, 'tdJSEvsdxeR7u2390')
      .then((result) => {
        console.log(result.text);
        setIsMessageSent(true);
        toast.success(<div>
          Your message has been sent successfully!<br />
          We will contact you shortly.
        </div>, {
          position: "top-center",
          autoClose: 4000 // Display for 4 seconds
        });
      }, (error) => {
        console.log(error.text);
        toast.error('Oops! Something went wrong. Please try again later.', {
          position: "top-center",
          autoClose: 4000 // Display for 4 seconds
        });
      });

    // Clear the form after submission (optional)
    e.target.reset();
  };
    return(
      
        <div className="contact3 py-5" id="contact" style={{overflowX:"hidden"}}>
      <div className="row">
        <div className="conatct_container">
          <div className="row">
            <div className="col-lg-6">
            
              {/* Added Bootstrap container to ensure consistent padding and margins */}
              <div className="card-shadow">
              <iframe src="https://www.google.com/maps/d/embed?mid=19SyI43p5VQvewk5s6DxMA-GPQvA&hl=en_US&ehbc=2E312F" width="560" height="470" title="map"></iframe>
              </div>
        
            </div>
            <div className="col-lg-6">
           
              <div className="contact-box ml-3  ">
                {/* Adjusted column width */}
                <h1 className="font-weight-light mt-2">Contact Us</h1>
                <form className="mt-4" onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-lg-11">
                      <div className="form-group mt-2">
                        <input className="form-control" type="text" name="name" placeholder="Name" required/>
                      </div>
                    </div>
                    <div className="col-lg-11">
                      <div className="form-group mt-2">
                        <input className="form-control" type="email" name="email" placeholder="Email" required />
                      </div>
                    </div>
                    <div className="col-lg-11">
                      <div className="form-group mt-2">
                        <input className="form-control" type="text" name="phone" placeholder="Phone" required/>
                      </div>
                    </div>

                    <div className="col-lg-11">
                      <div className="form-group mt-2">
                        <textarea className="form-control" rows="3" name="message" placeholder="Message"></textarea>
                      </div>
                    </div>
                    <div className="col-lg-11">
                      <button type="submit" className="btn btn-danger-gradiant mt-3 text-white border-0 px-3 py-2"><span>Submit</span></button>
                    </div>
                  </div>
                </form>
              </div>
            
            </div>
            <div className="col-lg-12 custome-contact" >
              <div className="card mt-4 border-0 mb-4 " style={{background:"none", boxShadow:"none"}}>
              <div className="row  ">
                  <div className="col-lg-4 col-md-4 ">
                 
                    <div className="card-body d-flex align-items-center c-detail pl-0 ">
                      <div className="mr-3 align-self-center">
                        <img src="https://www.wrappixel.com/demos/ui-kit/wrapkit/assets/images/contact/icon1.png" alt="Address" style={{width:"40px", height:"40px"}} />
                      </div>
                      <div className="">
                        <h6 className="font-weight-medium">{"Address"}</h6>
                        <p className="">{"Doha, Qatar"}</p>
                      </div>
                    </div>
                 
                  </div>
                  <div className="col-lg-4 col-md-4">
                 
                    <div className="card-body d-flex align-items-center c-detail">
                      <div className="mr-3 align-self-center">
                        <img src="https://www.wrappixel.com/demos/ui-kit/wrapkit/assets/images/contact/icon2.png" alt="Phone" style={{width:"40px", height:"40px"}} />
                      </div>
                      <div className="">
                        <h6 className="font-weight-medium">{"Phone"}</h6>
    
                        <p className="" style={{marginLeft:"5px"}}>+974 70165182
                        </p>
                      </div>
                    </div>
               
                  </div>
                  <div className="col-lg-4 col-md-4">
                  
                    <div className="card-body d-flex align-items-center c-detail">
                      <div className="mr-3 align-self-center">
                        <img src="https://www.wrappixel.com/demos/ui-kit/wrapkit/assets/images/contact/icon3.png" alt="Email" style={{width:"40px", height:"40px"}} />
                      </div>
                      <div className="">
                        <h6 className="font-weight-medium">{"Email"}</h6>
                        <p className="">
                        sales@desertbyte.qa
                          <br /> support@desertbyte.qa
                        </p>
                      </div>
                    </div>
                   
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
     
    {/* <div className="social-btns">
    
    <a href="https://www.facebook.com/profile.php?id=61558314994594&mibextid=ZbWKwL" target="_blank" rel="noopener noreferrer"> <button className="btn facebook" style={{ backgroundColor: '#1877F2', color:"white" }}><FontAwesomeIcon icon={faFacebookF} /></button></a>
    <a href="https://twitter.com/desertbyteqa" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block' }}> <button className="btn twitter" style={{ backgroundColor: '#1DA1F2', color:"white" }}><FontAwesomeIcon icon={faTwitter} /></button></a>
    <a href="https://www.instagram.com/desertbyteqa?igsh=MXQ0eTJxeGk3NmN3Zw==" target="_blank" rel="noopener noreferrer"><button className="btn instagram" style={{ backgroundColor:"#f2849c" , color:"white" }}><FontAwesomeIcon icon={faInstagram} /></button></a>
    <a href="https://www.linkedin.com/company/desertbyte/" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block' }}> <button className="btn linkedin" style={{ backgroundColor: '#1DA1F2' , color:"white"}}><FontAwesomeIcon icon={faLinkedinIn} /></button></a>
    <a href="https://wa.me/+97470165182" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block' }}><button className="btn whatsapp" style={{ backgroundColor: '#25d366' , color:"white"}}><FontAwesomeIcon icon={faWhatsapp} /></button></a>
      
      </div> */}

      <ToastContainer />
    </div>
    )
}

export default Contact
