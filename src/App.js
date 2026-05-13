import logo from './logo.svg';
import './App.css';
import React, { useEffect, useState } from 'react'; 

const BASE_URL = 'http://localhost:8000/'

function App() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    fetch(BASE_URL + 'post/all')
      .then(response => {
        const json = response.json()
        console.log(json);
        if (response.ok) {
          return json
        }
        throw response
      })
      .then(data => {
        return data.reverse()
      })
      .then(data => {
        setPosts(data)
      })
      .catch(error => {
        console.log(error);
        alert(error)
      })
  }, [])

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <div className='posts_display'>
            {
                posts.map(post => (
                    <div key={post.id}>
                        {post.title}
                    </div>
                ))
            }
        </div>
      </header>
    </div>
  );
}

export default App;