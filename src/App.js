// Import React and CSS
import React from 'react';
import './App.css';

// Main App component as a class-based component
class App extends React.Component {
  // Constructor method for initializing state and binding methods
  constructor(props) {
    super(props); // Must call super(props) first in constructor
    
    // Initialize component state
    this.state = {
      // Person object containing profile information
      person: {
        fullName: "Monkey D Dragon", // Full name of the person
        bio: " Monkey D. Dragon, also known as the \"Rebellious Dragon\", is the infamous supreme commander and founder of the Revolutionary Army (originally the Freedom Fighters). Aformer Marine, his discontent with the organization's outlook on justice particularly after the incidents of both God Valley and Ohara led to his defection and desire to oppose the World Government in its entirety. Having campaigned toward its downfall for over thirty years, he is labeled the \'World's Worst Criminal'", // Biography description
        imgSrc: "https://tse4.mm.bing.net/th/id/OIP.ASkpqWmi6lSjJvVjkhsVyAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3", // Profile image URL
        profession: "Supreme Commander of the Revolutionary Army" // Professional title
      },
      shows: false, // Boolean to control profile visibility
      mountTime: new Date(), // Timestamp when component was mounted
      timeSinceMount: 0 // Counter for time since component mount
    };
  }

  // Method to toggle the show/hide state of the profile
  // Uses functional setState to ensure correct state updates
  toggleShow = () => {
    this.setState(prevState => ({
      shows: !prevState.shows // Invert the current shows value
    }));
  };

  // Lifecycle method - called after component is mounted to the DOM
  componentDidMount() {
    console.log("Component mounted - starting interval timer");
    
    // Set up an interval that updates every second (1000ms)
    // This updates the time since component was mounted
    this.intervalId = setInterval(() => {
      const currentTime = new Date(); // Get current time
      // Calculate time difference in seconds between current time and mount time
      const timeDiff = Math.floor((currentTime - this.state.mountTime) / 1000);
      
      // Update state with new time difference
      this.setState({
        timeSinceMount: timeDiff
      });
    }, 1000); // Interval set to 1000 milliseconds (1 second)
  }

  // Lifecycle method - called right before component is unmounted and destroyed
  componentWillUnmount() {
    console.log("Component unmounting - cleaning up interval");
    
    // Clean up the interval to prevent memory leaks
    // This is crucial - without cleanup, interval would continue running
    if (this.intervalId) {
      clearInterval(this.intervalId); // Clear the interval using the stored ID
    }
  }

  // Render method - required for class components, returns JSX
  render() {
    // Destructure state variables for easier access
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          {/* Application title */}
          <h1>Person Profile Dashboard</h1>
          
          {/* Toggle button for showing/hiding profile */}
          {/* Button text changes based on current show state */}
          <button onClick={this.toggleShow} className="toggle-btn">
            {shows ? 'Hide Profile' : 'Show Profile'}
          </button>

          {/* Time display section - shows how long component has been mounted */}
          <div className="time-display">
            <p>Time since component mounted: <strong>{timeSinceMount}</strong> seconds</p>
          </div>

          {/* Conditional rendering - profile only shows when 'shows' is true */}
          {/* Using logical AND operator for conditional rendering */}
          {shows && (
            <div className="profile-container">
              {/* Profile card containing person information */}
              <div className="profile-card">
                {/* Profile image */}
                <img 
                  src={person.imgSrc} 
                  alt={person.fullName} // Accessibility: alt text for image
                  className="profile-image"
                />
                
                {/* Profile information section */}
                <div className="profile-info">
                  {/* Person's full name */}
                  <h2>{person.fullName}</h2>
                  
                  {/* Person's profession with special styling */}
                  <p className="profession">{person.profession}</p>
                  
                  {/* Person's biography */}
                  <p className="bio">{person.bio}</p>
                </div>
              </div>
            </div>
          )}
        </header>
      </div>
    );
  }
}

// Export the component for use in other files
export default App;