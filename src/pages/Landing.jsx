import React from 'react'
import landingImage from '../assets/original-1ea5a96a2f3ab996e7169b05f0ace0b5.gif'
import manage from '../assets/manage.png'
import history from '../assets/history.png'
import catogorise from '../assets/catogorise.png'
import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Landing() {
  return (
    <div className='container mt-5'>
      <div className='row align-items-center mt-5'>
        <div className='col-lg-5'>
          <h3 className='dancing-script-uniquifier' style={{color:'#c6ff00'}}>Welcome to our <span style={{color:'#AD1457'}}>Video Player</span></h3>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. In provident vitae voluptate quos, dolorum eos quod accusamus adipisci? Velit quam quo ab natus cum, est commodi mollitia sint totam eaque.</p>
          <Link to="/home" className='btn btn-info'>Get Started</Link>
        </div>
        <div className='col-lg-7'>
          <img src={landingImage} alt="Video Player" className="img-fluid" />
        </div>
      </div>

      {/*Features Section*/}
      <div className='container mt-5'>
        <h2 className='dancing-script-uniquifier text-center' style={{color:'#c6ff00' ,fontSize:'60px'}}>Features</h2>
        <div className='row'>
          <div className='col-lg-4 mb-4'>
            <Card className="h-100">
              <Card.Img src={manage} alt="Video Player" />
              <Card.Body>
                <Card.Title className=' pacifico-regular' style={{color:'#afb42b' ,fontSize:'30px'}}>Manage your videos</Card.Title>
                <Card.Text>
                  Some quick example text to build on the card title and make up the bulk of the card's content.
                </Card.Text>
              </Card.Body>
            </Card>
          </div>
          <div className='col-lg-4 mb-4'>
            <Card className="h-100">
            <Card.Img src={catogorise} alt="Video Player" />
              <Card.Body>
                <Card.Title className='pacifico-regular' style={{color:'#afb42b' ,fontSize:'30px'}}>catogorise videos
                </Card.Title>
                <Card.Text>
                  Some quick example text to build on the card title and make up the bulk of the card's content.
                </Card.Text>
              </Card.Body>
            </Card>
          </div>
          <div className='col-lg-4 mb-4'>
            <Card className="h-100">
            <Card.Img src={history} alt="Video Player" />
              <Card.Body>
                <Card.Title className='pacifico-regular' style={{color:'#afb42b' ,fontSize:'30px'}}>Manage History</Card.Title>
                <Card.Text>
                  Some quick example text to build on the card title and make up the bulk of the card's content.
                </Card.Text>
              </Card.Body>
            </Card>
          </div>
          
        </div>
      </div>

      {/*Bordered Box Section*/}
      <div className='container mt-5'>
        <div className='border rounded p-4' style={{ borderColor: '#c6ff00' }}>
          <div className='row'>
            <div className='col-lg-6 border-end' style={{ borderColor: '#c6ff00' }}>
              <h4 className='pacifico-regular' style={{color:'#afb42b'}}>Simple fast and powerful</h4>
              <p><span className='pacifico-regular' style={{fontWeight: 'bold',fontSize:'20px', color: '#afb42b'}}>Play Everythings:</span> ipsum dolor sit amet, consectetur adipisicing elit. Quidem odit error consectetur, accusantium, nisi ad consequatur doloribus tempora ex illum deleniti corrupti assumenda dolorem iste? Ratione excepturi aperiam quos ab!</p>

              <p><span className='pacifico-regular' style={{fontWeight: 'bold',fontSize:'20px', color: '#afb42b'}}>Categorise video:</span> ipsum dolor sit amet, consectetur adipisicing elit. Quidem odit error consectetur, accusantium, nisi ad consequatur doloribus tempora ex illum deleniti corrupti assumenda dolorem iste? Ratione excepturi aperiam quos ab!</p>

              <p><span className='pacifico-regular' style={{fontWeight: 'bold',fontSize:'20px', color: '#afb42b'}}>Manage History:</span> ipsum dolor sit amet, consectetur adipisicing elit. Quidem odit error consectetur, accusantium, nisi ad consequatur doloribus tempora ex illum deleniti corrupti assumenda dolorem iste? Ratione excepturi aperiam quos ab!</p>
              

            </div>
            <div className='col-lg-6 border-end' style={{ borderColor: '#c6ff00' }}>
            <iframe width="560" height="315" src="https://www.youtube.com/embed/EuQjXnhhSzU?si=rSahN-ENkwKZlOO2" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>
           
          </div>
        </div>
      </div>

      
    </div>
  )
}

export default Landing