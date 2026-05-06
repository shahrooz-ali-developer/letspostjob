import React from 'react';
import { Link } from 'react-router-dom';

const MyProfileFeed = () => {
  return (
    <div>
      <section className="cover-sec">
        <img src="/images/resources/cover-img.jpg" alt="" />
        <div className="add-pic-box">
          <div className="container">
            <div className="row no-gutters">
              <div className="col-lg-12 col-sm-12">
                <input type="file" id="file" />
                <label htmlFor="file">Change Image</label>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main>
        <div className="main-section">
          <div className="container">
            <div className="main-section-data">
              <div className="row">
                <div className="col-lg-3">
                  <div className="main-left-sidebar">
                    <div className="user_profile">
                      <div className="user-pro-img">
                        <img src="/images/resources/user-pro-img.png" alt="" />
                        <div className="add-dp" id="OpenImgUpload">
                          <input type="file" id="file" />
                          <label htmlFor="file"><i className="fas fa-camera"></i></label>
                        </div>
                      </div>
                      <div className="user_pro_status">
                        <ul className="flw-status">
                          <li>
                            <span>Following</span>
                            <b>34</b>
                          </li>
                          <li>
                            <span>Followers</span>
                            <b>155</b>
                          </li>
                        </ul>
                      </div>
                      <ul className="social_links">
                        <li><a href="#" title=""><i className="la la-globe"></i> www.example.com</a></li>
                        <li><a href="#" title=""><i className="fa fa-facebook-square"></i> Http://www.facebook.com/john...</a></li>
                        <li><a href="#" title=""><i className="fa fa-twitter"></i> Http://www.Twitter.com/john...</a></li>
                        <li><a href="#" title=""><i className="fa fa-google-plus-square"></i> Http://www.googleplus.com/john...</a></li>
                        <li><a href="#" title=""><i className="fa fa-behance-square"></i> Http://www.behance.com/john...</a></li>
                        <li><a href="#" title=""><i className="fa fa-pinterest"></i> Http://www.pinterest.com/john...</a></li>
                        <li><a href="#" title=""><i className="fa fa-instagram"></i> Http://www.instagram.com/john...</a></li>
                        <li><a href="#" title=""><i className="fa fa-youtube"></i> Http://www.youtube.com/john...</a></li>
                      </ul>
                    </div>
                    <div className="suggestions full-width">
                      <div className="sd-title">
                        <h3>People Viewed Profile</h3>
                        <i className="la la-ellipsis-v"></i>
                      </div>
                      <div className="suggestions-list">
                        <div className="suggestion-usd">
                          <img src="/images/resources/s1.png" alt="" />
                          <div className="sgt-text">
                            <h4>Jessica William</h4>
                            <span>Graphic Designer</span>
                          </div>
                          <span><i className="la la-plus"></i></span>
                        </div>
                        <div className="suggestion-usd">
                          <img src="/images/resources/s2.png" alt="" />
                          <div className="sgt-text">
                            <h4>John Doe</h4>
                            <span>PHP Developer</span>
                          </div>
                          <span><i className="la la-plus"></i></span>
                        </div>
                        <div className="suggestion-usd">
                          <img src="/images/resources/s3.png" alt="" />
                          <div className="sgt-text">
                            <h4>Poonam</h4>
                            <span>Wordpress Developer</span>
                          </div>
                          <span><i className="la la-plus"></i></span>
                        </div>
                        <div className="suggestion-usd">
                          <img src="/images/resources/s4.png" alt="" />
                          <div className="sgt-text">
                            <h4>Bill Gates</h4>
                            <span>C & C++ Developer</span>
                          </div>
                          <span><i className="la la-plus"></i></span>
                        </div>
                        <div className="suggestion-usd">
                          <img src="/images/resources/s5.png" alt="" />
                          <div className="sgt-text">
                            <h4>Jessica William</h4>
                            <span>Graphic Designer</span>
                          </div>
                          <span><i className="la la-plus"></i></span>
                        </div>
                        <div className="suggestion-usd">
                          <img src="/images/resources/s6.png" alt="" />
                          <div className="sgt-text">
                            <h4>John Doe</h4>
                            <span>PHP Developer</span>
                          </div>
                          <span><i className="la la-plus"></i></span>
                        </div>
                        <div className="view-more">
                          <a href="#" title="">View More</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="main-ws-sec">
                    <div className="user-tab-sec rewivew">
                      <h3>John Doe</h3>
                      <div className="star-descp">
                        <span>Graphic Designer at Self Employed</span>
                        <ul>
                          <li><i className="fa fa-star"></i></li>
                          <li><i className="fa fa-star"></i></li>
                          <li><i className="fa fa-star"></i></li>
                          <li><i className="fa fa-star"></i></li>
                          <li><i className="fa fa-star-half-o"></i></li>
                        </ul>
                        <a href="#" title="">Status</a>
                      </div>
                      <div className="tab-feed st2 settingjb">
                        <ul>
                          <li data-tab="feed-dd" className="active">
                            <a href="#" title="">
                              <img src="/images/ic1.png" alt="" />
                              <span>Feed</span>
                            </a>
                          </li>
                          <li data-tab="info-dd">
                            <a href="#" title="">
                              <img src="/images/ic2.png" alt="" />
                              <span>Info</span>
                            </a>
                          </li>
                          <li data-tab="saved-jobs">
                            <a href="#" title="">
                              <img src="/images/ic4.png" alt="" />
                              <span>Jobs</span>
                            </a>
                          </li>
                          <li data-tab="my-bids">
                            <a href="#" title="">
                              <img src="/images/ic5.png" alt="" />
                              <span>Bids</span>
                            </a>
                          </li>
                          <li data-tab="portfolio-dd">
                            <a href="#" title="">
                              <img src="/images/ic3.png" alt="" />
                              <span>Portfolio</span>
                            </a>
                          </li>
                          <li data-tab="rewivewdata">
                            <a href="#" title="">
                              <img src="/images/review.png" alt="" />
                              <span>Reviews</span>
                            </a>
                          </li>
                          <li data-tab="payment-dd">
                            <a href="#" title="">
                              <img src="/images/ic6.png" alt="" />
                              <span>Payment</span>
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="product-feed-tab current" id="feed-dd">
                      <div className="posts-section">
                        <div className="post-bar">
                          <div className="post_topbar">
                            <div className="usy-dt">
                              <img src="/images/resources/us-pic.png" alt="" />
                              <div className="usy-name">
                                <h3>John Doe</h3>
                                <span><img src="/images/clock.png" alt="" />3 min ago</span>
                              </div>
                            </div>
                            <div className="ed-opts">
                              <a href="#" title="" className="ed-opts-open"><i className="la la-ellipsis-v"></i></a>
                              <ul className="ed-options">
                                <li><a href="#" title="">Edit Post</a></li>
                                <li><a href="#" title="">Unsaved</a></li>
                                <li><a href="#" title="">Unbid</a></li>
                                <li><a href="#" title="">Close</a></li>
                                <li><a href="#" title="">Hide</a></li>
                              </ul>
                            </div>
                          </div>
                          <div className="epi-sec">
                            <ul className="descp">
                              <li><img src="/images/icon8.png" alt="" /><span>Epic Coder</span></li>
                              <li><img src="/images/icon9.png" alt="" /><span>India</span></li>
                            </ul>
                            <ul className="bk-links">
                              <li><a href="#" title=""><i className="la la-bookmark"></i></a></li>
                              <li><a href="#" title=""><i className="la la-envelope"></i></a></li>
                            </ul>
                          </div>
                          <div className="job_descp">
                            <h3>Senior Wordpress Developer</h3>
                            <ul className="job-dt">
                              <li><a href="#" title="">Full Time</a></li>
                              <li><span>$30 / hr</span></li>
                            </ul>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam luctus hendrerit metus, ut ullamcorper quam finibus at. Etiam id magna sit amet... <a href="#" title="">view more</a></p>
                            <ul className="skill-tags">
                              <li><a href="#" title="">HTML</a></li>
                              <li><a href="#" title="">PHP</a></li>
                              <li><a href="#" title="">CSS</a></li>
                              <li><a href="#" title="">Javascript</a></li>
                              <li><a href="#" title="">Wordpress</a></li>
                            </ul>
                          </div>
                          <div className="job-status-bar">
                            <ul className="like-com">
                              <li>
                                <a href="#"><i className="fas fa-heart"></i> Like</a>
                                <img src="/images/liked-img.png" alt="" />
                                <span>25</span>
                              </li>
                              <li><a href="#" className="com"><i className="fas fa-comment-alt"></i> Comment 15</a></li>
                            </ul>
                            <a href="#"><i className="fas fa-eye"></i>Views 50</a>
                          </div>
                        </div>
                        <div className="post-bar">
                          <div className="post_topbar">
                            <div className="usy-dt">
                              <img src="/images/resources/us-pic.png" alt="" />
                              <div className="usy-name">
                                <h3>John Doe</h3>
                                <span><img src="/images/clock.png" alt="" />3 min ago</span>
                              </div>
                            </div>
                            <div className="ed-opts">
                              <a href="#" title="" className="ed-opts-open"><i className="la la-ellipsis-v"></i></a>
                              <ul className="ed-options">
                                <li><a href="#" title="">Edit Post</a></li>
                                <li><a href="#" title="">Unsaved</a></li>
                                <li><a href="#" title="">Unbid</a></li>
                                <li><a href="#" title="">Close</a></li>
                                <li><a href="#" title="">Hide</a></li>
                              </ul>
                            </div>
                          </div>
                          <div className="epi-sec">
                            <ul className="descp">
                              <li><img src="/images/icon8.png" alt="" /><span>Front End Developer</span></li>
                              <li><img src="/images/icon9.png" alt="" /><span>India</span></li>
                            </ul>
                            <ul className="bk-links">
                              <li><a href="#" title=""><i className="la la-bookmark"></i></a></li>
                              <li><a href="#" title=""><i className="la la-envelope"></i></a></li>
                              <li><a href="#" title="" className="bid_now">Bid Now</a></li>
                            </ul>
                          </div>
                          <div className="job_descp">
                            <h3>Simple Classified Site</h3>
                            <ul className="job-dt">
                              <li><span>$300 - $350</span></li>
                            </ul>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam luctus hendrerit metus, ut ullamcorper quam finibus at. Etiam id magna sit amet... <a href="#" title="">view more</a></p>
                            <ul className="skill-tags">
                              <li><a href="#" title="">HTML</a></li>
                              <li><a href="#" title="">PHP</a></li>
                              <li><a href="#" title="">CSS</a></li>
                              <li><a href="#" title="">Javascript</a></li>
                              <li><a href="#" title="">Wordpress</a></li>
                            </ul>
                          </div>
                          <div className="job-status-bar">
                            <ul className="like-com">
                              <li>
                                <a href="#"><i className="fas fa-heart"></i> Like</a>
                                <img src="/images/liked-img.png" alt="" />
                                <span>25</span>
                              </li>
                              <li><a href="#" className="com"><i className="fas fa-comment-alt"></i> Comment 15</a></li>
                            </ul>
                            <a href="#"><i className="fas fa-eye"></i>Views 50</a>
                          </div>
                        </div>
                        <div className="post-bar">
                          <div className="post_topbar">
                            <div className="usy-dt">
                              <img src="/images/resources/us-pc2.png" alt="" />
                              <div className="usy-name">
                                <h3>John Doe</h3>
                                <span><img src="/images/clock.png" alt="" />3 min ago</span>
                              </div>
                            </div>
                            <div className="ed-opts">
                              <a href="#" title="" className="ed-opts-open"><i className="la la-ellipsis-v"></i></a>
                              <ul className="ed-options">
                                <li><a href="#" title="">Edit Post</a></li>
                                <li><a href="#" title="">Unsaved</a></li>
                                <li><a href="#" title="">Unbid</a></li>
                                <li><a href="#" title="">Close</a></li>
                                <li><a href="#" title="">Hide</a></li>
                              </ul>
                            </div>
                          </div>
                          <div className="epi-sec">
                            <ul className="descp">
                              <li><img src="/images/icon8.png" alt="" /><span>Epic Coder</span></li>
                              <li><img src="/images/icon9.png" alt="" /><span>India</span></li>
                            </ul>
                            <ul className="bk-links">
                              <li><a href="#" title=""><i className="la la-bookmark"></i></a></li>
                              <li><a href="#" title=""><i className="la la-envelope"></i></a></li>
                            </ul>
                          </div>
                          <div className="job_descp">
                            <h3>Senior UI / UX designer</h3>
                            <ul className="job-dt">
                              <li><a href="#" title="">Par Time</a></li>
                              <li><span>$10 / hr</span></li>
                            </ul>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam luctus hendrerit metus, ut ullamcorper quam finibus at. Etiam id magna sit amet... <a href="#" title="">view more</a></p>
                            <ul className="skill-tags">
                              <li><a href="#" title="">HTML</a></li>
                              <li><a href="#" title="">PHP</a></li>
                              <li><a href="#" title="">CSS</a></li>
                              <li><a href="#" title="">Javascript</a></li>
                              <li><a href="#" title="">Wordpress</a></li>
                            </ul>
                          </div>
                          <div className="job-status-bar">
                            <ul className="like-com">
                              <li>
                                <a href="#"><i className="fas fa-heart"></i> Like</a>
                                <img src="/images/liked-img.png" alt="" />
                                <span>25</span>
                              </li>
                              <li><a href="#" className="com"><i className="fas fa-comment-alt"></i> Comment 15</a></li>
                            </ul>
                            <a href="#"><i className="fas fa-eye"></i>Views 50</a>
                          </div>
                        </div>
                        <div className="post-bar">
                          <div className="post_topbar">
                            <div className="usy-dt">
                              <img src="/images/resources/us-pic.png" alt="" />
                              <div className="usy-name">
                                <h3>John Doe</h3>
                                <span><img src="/images/clock.png" alt="" />3 min ago</span>
                              </div>
                            </div>
                            <div className="ed-opts">
                              <a href="#" title="" className="ed-opts-open"><i className="la la-ellipsis-v"></i></a>
                              <ul className="ed-options">
                                <li><a href="#" title="">Edit Post</a></li>
                                <li><a href="#" title="">Unsaved</a></li>
                                <li><a href="#" title="">Unbid</a></li>
                                <li><a href="#" title="">Close</a></li>
                                <li><a href="#" title="">Hide</a></li>
                              </ul>
                            </div>
                          </div>
                          <div className="epi-sec">
                            <ul className="descp">
                              <li><img src="/images/icon8.png" alt="" /><span>Epic Coder</span></li>
                              <li><img src="/images/icon9.png" alt="" /><span>India</span></li>
                            </ul>
                            <ul className="bk-links">
                              <li><a href="#" title=""><i className="la la-bookmark"></i></a></li>
                              <li><a href="#" title=""><i className="la la-envelope"></i></a></li>
                              <li><a href="#" title="" className="bid_now">Bid Now</a></li>
                            </ul>
                          </div>
                          <div className="job_descp">
                            <h3>Ios Shopping mobile app</h3>
                            <ul className="job-dt">
                              <li><span>$300 - $350</span></li>
                            </ul>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam luctus hendrerit metus, ut ullamcorper quam finibus at. Etiam id magna sit amet... <a href="#" title="">view more</a></p>
                            <ul className="skill-tags">
                              <li><a href="#" title="">HTML</a></li>
                              <li><a href="#" title="">PHP</a></li>
                              <li><a href="#" title="">CSS</a></li>
                              <li><a href="#" title="">Javascript</a></li>
                              <li><a href="#" title="">Wordpress</a></li>
                            </ul>
                          </div>
                          <div className="job-status-bar">
                            <ul className="like-com">
                              <li>
                                <a href="#"><i className="fas fa-heart"></i> Like</a>
                                <img src="/images/liked-img.png" alt="" />
                                <span>25</span>
                              </li>
                              <li><a href="#" className="com"><i className="fas fa-comment-alt"></i> Comment 15</a></li>
                            </ul>
                            <a href="#"><i className="fas fa-eye"></i>Views 50</a>
                          </div>
                        </div>
                        <div className="process-comm">
                          <div className="spinner">
                            <div className="bounce1"></div>
                            <div className="bounce2"></div>
                            <div className="bounce3"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MyProfileFeed;