import './App.css';
import Greeting from './Greeting';
import UserCard from './UserCard';
import TaskList from './TaskList';

function App(){
  return(
    <div className='App'>
      <Greeting />
      <UserCard
      name= "Дмитрий Брекоткин"
      role="Администратор"
      avatarUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTltQY95t-ZhLbY5Qm23E1rgqVZWDkMe45vKA&s"
      isOnline={false}
      />  

      
      <TaskList />
      
    </div>
  );
}
export default App;