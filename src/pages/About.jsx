function About() {
  return (
    <div className="p-8">
  <h2 className="text-3xl font-bold mb-6">About Me</h2>
  <div className="grid grid-cols-3 gap-6">
    <div className="bg-blue-100 rounded-lg shadow p-6">
      <h3 className="text-xl font-bold">Hobbies</h3>
      <ul className="text-gray-600 mt-2">
        <li>Backstage crew</li>
        <li>Soccer</li>
        <li>Sewing</li>
        <li>Journalism</li>
      </ul>
    </div>
    <div className="bg-blue-100 rounded-lg shadow p-6">
      <h3 className="text-xl font-bold">Recommendations (Linked)</h3>
      <ul className="text-gray-600 mt-2">
        <li><a href="https://maps.app.goo.gl/zVmkSrVgC5tYa7W16" target="_blank" rel="noopener noreferrer">Redwood Park</a></li>
        <li><a href="https://maps.app.goo.gl/Nb7SbtmFArKawVW18" target="_blank" rel="noopener noreferrer">Crepevine Restaurant</a></li>
        <li><a href="https://maps.app.goo.gl/hPxX8gbsJ3L32e6k8" target="_blank" rel="noopener noreferrer">Frozen Yogurt Restaurant</a></li>
      </ul>
    </div>
  </div>
</div>
  )
}

export default About

