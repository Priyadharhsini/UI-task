import './App.css'
import logo from '../src/assets/logo.png'
import logoimg from '../src/assets/logo-img.jpg'
import profit from '../src/assets/profit.png'
import profile1 from '../src/assets/tutor1.jpg'
import profile2 from '../src/assets/tutor2.webp'
import profile3 from '../src/assets/tutor3.jpg'
import profile4 from '../src/assets/tutor4.webp'
function App() {
 

  return (
    <>

    {/* nav bar section */}
      <section className='Navbar space'>
        <div className='container-fluid navbar d-flex text-light'>
            <div className='d-flex'>
              <img src={logo} alt="" className='logo undo'/>
              <h4 className='p-3 undo'>SPECTRA</h4>
              <h2 className='d-none logo-bar'> <i class="fa-solid fa-bars pe-2"></i></h2>
            </div>
            <h2 className='me-5 head-nav'>Overview</h2>
            <label className='nav-label'>
              <i class="fa-solid fa-magnifying-glass"></i><input type="text" placeholder='Search Here...'/>
            </label>
            <div className='d-flex'>
              <i class="fa-solid fa-moon p-3 ps-2 pb-2 me-2 border border-dark rounded"></i>
              <i class="fa-solid fa-bell p-3 ps-2 pb-2 me-2 border border-dark rounded"></i>
              <img className='logoimg ms-2 rounded' src={logoimg} alt="" />
              
            </div>
        </div>
      </section>

      {/* banner section */}
      <section>
        <div className='container-fluid'>
          {/* MENU BAR */}
          <div className='row'>
            <div className='col-md-2 text-light deep-left'>
              <p><i class="fa-solid fa-grip"></i> Dashboard</p>
              <p><i class="fa-solid fa-chart-simple"></i> Analytics</p>
              <p><i class="fa-solid fa-user"></i> Contacts</p>
              <p><i class="fa-solid fa-envelope"></i> Mail</p>
              <p><i class="fa-solid fa-calendar-days"></i> Calender</p>
              <p><i class="fa-solid fa-gear"></i> Settings</p>
            </div>
            <div className='col-md-7'>
              <div className='row p-2 gap-2'>
                <div className='col-md-6 col-12 profit p-3'>
                  <div className='d-flex '>
                    <div className='d-flex w-75'>
                      <i class="fa-solid fa-money-check-dollar pt-2 pe-2"></i>
                      <h4>Profit</h4>
                    </div>
                    <i class="fa-solid fa-ellipsis-vertical p-2 ms-5"></i>
                  </div>
                  <center><img src={profit} alt="" className='profit-img'/></center>
                  <p className='mt-2'><b>+14%</b> Since last week</p>
                  <h2>$12 895.5</h2>
                </div>
                <div className='col-md-6 text-light sales-report p-3'>
                  <div className='d-flex justify-content-between'>
                    <div>
                      <h2>Sales Report</h2>
                      <div className='d-flex'>
                        <p>Earnings</p>
                      <p><span className='text-secondary ps-2'>Payments</span></p>
                      </div>
                    </div>
                    <div>
                      <p>Week <i class="fa-solid fa-arrow-down rounded bg-secondary"></i></p>
                    </div>
                  </div>

                  {/* graph-sales report */}
                  <div className='d-flex'>
                    <div>
                      <p className='mt-2'>15k</p>
                      <p className='mt-2'>10k</p>
                      <p className='mt-2'>5k</p>
                      <p className='mt-2'>0</p>
                    </div>
                    <div className='d-flex gap-4 p-3 bar-wrap'>
                      <div className='bar h-50 mt-5 rounded'></div>
                      <div className='bar h-25 mt-5 pt-5 rounded'></div>
                      <div className='bar h-50 mt-5 rounded'></div>
                      <div className='bar h-25 mt-5 rounded'></div>
                      <div className='bar h-100 mt-3 bg-warning rounded'></div>
                      <div className='bar h-25 mt-5 rounded'></div>
                      <div className='bar h-75 mt-5 rounded'></div>
                    </div>
                  </div>
                  <div>
                  <span className='text-secondary ms-3 sun'>Sun</span>
                  <span className='text-secondary ms-3 sun'>Mon</span>
                  <span className='text-secondary ms-3 sun'>Tues</span>
                  <span className='text-secondary ms-3 sun'>Wed</span>
                  <span className='text-secondary ms-3 sun'>Thur</span>
                  <span className='text-secondary ms-3 sun'>Fri</span>
                  <span className='text-secondary ms-3 sun'>Sat</span>
                </div>
                </div>
                
              </div>
              {/* Invoices reports */}
              <div className='row w-100 invoices text-light ms-1 p-2'>
                <div className='d-flex justify-content-between'>
                  <div>
                    <h3>Invoices</h3>
                    <p className='text-secondary'>3251 Invoices</p>
                  </div>
                  <div>
                  <i class="fa-solid fa-bars pe-2"></i>
                  <i class="fa-solid fa-arrow-down pe-2"></i>
                  <h5 className='d-inline pe-2'>Report</h5>
                  </div>
                </div>

                <div className='row text-center'>
                  <div className="col"><p>Customer Name</p></div>
                  <div className="col undo"><p>Date</p></div>
                  <div className="col"><p>Amount</p></div>
                  <div className="col undo"><p>Product id</p></div>
                  <div className="col"><p>Status</p></div>
                  <div className="col undo"><p>Option</p></div>
                </div>
                <div className='row text-center'>
                  <div className="col">
                    <div className='d-flex'>
                      <img className='profile' src={profile1} alt="" />
                      <p>Arlence mcCoy</p>
                    </div>
                  </div>
                  <div className="col undo">
                    <p>31 Aug 2023</p>
                  </div>
                  <div className="col"><p>$3 2302</p></div>
                  <div className="col undo"><p>001423</p></div>
                  <div className="col"><p>Paid</p></div>
                  <div className="col undo"><p>More</p></div>
                </div>
                <div className='row text-center'>
                   <div className="col">
                    <div className='d-flex'>
                      <img className='profile' src={profile2} alt="" />
                      <p>Arlence mcCoy</p>
                    </div>
                  </div>
                  <div className="col undo"><p>30 Aug 2023</p></div>
                  <div className="col"><p>$5 6305</p></div>
                  <div className="col undo"><p>004533</p></div>
                  <div className="col"><p>unPaid</p></div>
                  <div className="col undo"><p>More</p></div>
                </div>
                <div className='row text-center'>
                  <div className="col">
                    <div className='d-flex'>
                      <img className='profile' src={profile3} alt="" />
                    <p>Marvin Butcher</p>
                    </div>
                   
                  </div>
                  <div className="col undo"><p>30 Aug 2023</p></div>
                  <div className="col"><p>$4 230.0</p></div>
                  <div className="col undo"><p>001784</p></div>
                  <div className="col"><p>Paid</p></div>
                  <div className="col undo"><p>More</p></div>
                </div>
                <div className='row text-center'>
                  <div className="col">
                    <div className='d-flex'>
                      <img className='profile' src={profile4} alt="" />
                    <p>Marvin Butcher</p>
                    </div>
                    
                  </div>
                  <div className="col undo"><p>29 Aug 2023</p></div>
                  <div className="col"><p>$3 082.2</p></div>
                  <div className="col undo"><p>001515</p></div>
                  <div className="col"><p>Paid</p></div>
                  <div className="col undo"><p>More</p></div>
                </div>
              </div>
            </div>
            {/* Analytical AI section */}
            <div className='col-md-3 col-sm-5 col-12 text-light mt-3'>
              <div className="row w-100 p-3">
                <div className="col activity w-100">
                  <div className='d-flex justify-content-between'>
                <div>
                  <h4>Analytical AI</h4>
                  <p>Septemper 2023</p>
                </div>
                <i class="fa-solid fa-ellipsis-vertical p-2"></i>
                </div>
                
                <div class="graph-container position-relative">
            <div class="y-labels">
            <div>60k</div>
            <div>45k</div>
            <div>30k</div>
            <div>15k</div>
             <div>0</div>
            </div>
          <svg viewBox="0 0 600 250" xmlns="http://www.w3.org/2000/svg">
            <path d="M 0 200 
             C 100 100, 200 50, 300 100 
             S 500 180, 600 120" 
             fill="none" stroke="#9370DB" stroke-width="2" />
          <line x1="200" y1="0" x2="200" y2="250" class="vertical-line" />
          <circle cx="200" cy="75" r="6" class="highlight-dot" />
         </svg>
          <div class="x-labels">
    <span>1</span>
    <span>5</span>
    <span><strong>10</strong></span>
    <span>15</span>
    <span>20</span>
    <span>25</span>
    <span>30</span>
  </div>
</div>
                </div>
              </div>
              {/* Activity Section */}
              <div className="row w-100 p-3">
                <div className='col mt-4 activity p-2 w-100'>
                  <div className='d-flex justify-content-between'>
                    <h3>Activity</h3>
                    <i class="fa-solid fa-ellipsis-vertical p-2"></i>
                  </div>
                  <div className='circle-activity p-3'>
                    <h4>+13%</h4>
                    <span>Since Last Week</span>
                  </div>
                  <div className='d-flex activity-text'>
                    <div className='d-flex gap-2 p-2'>
                      <p><b>. Transaction</b></p>
                      <p>452</p>
                    </div>
                    <div>
                       <div className='d-flex gap-2 p-2'>
                      <p><b>.Payouts</b></p>
                      <p>412</p>
                    </div>
                    </div>


                    
                  </div>
                   <div className='d-flex justify-content-between activity-text'>
                    <div className='d-flex gap-2 p-2'>
                      <p><b>. Sales</b></p>
                      <p>715</p>
                    </div>
                    <div>
                       <div className='d-flex gap-2 p-2'>
                      <p><b>.Reports</b></p>
                      <p>128</p>
                    </div>
                    </div>


                    
                  </div>
                </div>
            </div>
            
</div>

          </div>
        </div>

      </section>
    </>
  )
}

export default App
