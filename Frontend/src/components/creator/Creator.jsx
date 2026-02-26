import React from 'react'
import Navbar from '../components_lite/Navbar'
import ankit from './Ankit.jpg';
import ritik from './ritik.jpg';
import gaurav from './gaurav.jpg';
import harshit from './Harshit.jpeg';

const Creator = () => {
  return (
    <div>
      <Navbar />
      <div className="flex flex-col items-center justify-center h-screen max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center w-full">
         
          <div className="flex justify-center">
  <div className="bg-white p-4 rounded-2xl shadow-xl">
    <img
      src={harshit}
      alt="Harshit Saini"
      className="
        h-96 w-72 
        object-cover 
        object-top 
        rounded-xl 
        shadow-md 
        transition-transform duration-300 hover:scale-105
      "
    />
  </div>
</div>
          
         <div>
  <h2 className="text-2xl font-bold text-gray-800 mb-4">Harshit Saini</h2>

  <p className="text-gray-600 mb-2">
    Harshit Saini is a <strong>final-year B.Tech student</strong> in 
    <strong> Computer Science & Engineering (Data Science)</strong> at 
    <strong> R.D. Engineering College, Ghaziabad</strong>, expected to graduate in 
    <strong> 2026</strong>.
  </p>

  <p className="text-gray-600 mb-2">
    He has hands-on experience in <strong>MERN Stack Development</strong> 
    (MongoDB, Express.js, React.js, Node.js) and is actively working as a 
    <strong> Full Stack Developer</strong> on real-world projects.
  </p>

  <p className="text-gray-600 mb-2">
    Along with web development, he has a strong interest in 
    <strong> Machine Learning</strong> and has studied core ML concepts such as 
    data preprocessing, supervised & unsupervised learning, and model evaluation.
  </p>

  <p className="text-gray-600">
    He is passionate about building scalable applications, learning new 
    technologies, and continuously improving his skills in 
    <strong> software development and data-driven solutions</strong>.
  </p>
</div>

        </div>
      </div>
      
      <hr className="w-full border-gray-300 my-6" />
      
      <div className="text-center p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Developers and Designers</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         
          <a href="https://ankitpathak.vercel.app/" target="_blank" rel="noopener noreferrer" className="block text-center">
            <img src={ankit} alt="Ankit Pathak" className="mx-auto rounded-lg shadow-md" />
            <h3 className="text-lg font-semibold text-gray-700 mt-2">Ankit Pathak</h3>
            <p className="text-gray-600 text-sm">Registration No: 21110125035</p>
            <p className="text-gray-600 text-sm">Full Stack Developer</p>
          </a>
         
          <a href="#" className="block text-center">
            <img src={ritik} alt="Ritik Shrivastava" className="mx-auto rounded-lg shadow-md" />
            <h3 className="text-lg font-semibold text-gray-700 mt-2">Ritik Shrivastava</h3>
            <p className="text-gray-600 text-sm">Registration No: 21110125043</p>
            <p className="text-gray-600 text-sm">UI/UX Designer</p>
          </a>
          
          <a href="#" className="block text-center">
            <img src={gaurav} alt="Gaurav Kumar" className="mx-auto rounded-lg shadow-md" />
            <h3 className="text-lg font-semibold text-gray-700 mt-2">Gaurav Kumar</h3>
            <p className="text-gray-600 text-sm">Registration No: 21110125023</p>
            <p className="text-gray-600 text-sm">Research</p>
          </a>
        </div>
      </div>
    </div>
  )
}

export default Creator
