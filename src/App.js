import './App.css';
import profile from './json/profile.json'
import statistics from './json/statistics.json'
import friends from './json/friends.json'
import User from './components/Profile';
import Statistics from './components/Statistics'
import FriendList from "./components/FriendsList";
import transaction from "./json/transaction.json";
import TransactionHistory from "./components/TransactionHistory";

function App() {
  return (
    <div>
      <User
        username={profile.username}
        tag={profile.tag}
        location={profile.location}
        avatar={profile.avatar}
        stats={profile.stats}
      />
      
      <Statistics stats={statistics}/>

      <FriendList friends={friends} />

      <TransactionHistory items={transaction} />
    </div>
  );
}

export default App;
