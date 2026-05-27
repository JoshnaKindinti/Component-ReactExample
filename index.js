const element = (
  // Write your code here.
  <div className='main-container'>
    <h1 className='heading'>Congratulations</h1>
    <div className='profile-container'>
      <img
        src='https://assets.ccbp.in/frontend/react-js/congrats-card-profile-img.png'
        className='profile-img'
      />
      <p className='name'>Kiran V</p>
      <p className='institute-name'>
        Vishnu Institute of Computer Education and Technology,Bhimavaram
      </p>
      <img
        src='https://assets.ccbp.in/frontend/react-js/congrats-card-watch-img.png'
        className='watch'
      />
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
