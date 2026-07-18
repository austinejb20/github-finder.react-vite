import { useState, useEffect } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import ProfileCard from "./components/ProfileCard";
import ErrorMessage from "./components/ErrorMessage";
import "./App.css";

export default function App() {
  const [searchInput, setSearchInput] = useState("");
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loadingRepos, setLoadingRepos] = useState(false);
  const [error, setError] = useState(false);

  // useEffect(() => {
  //   searchUser("burakorkmez");
  // }, []);

  async function searchUser(username) {
    const query = typeof username === "string" ? username : searchInput.trim();
    if (!query) return alert("please enter a username");

    setError(false);
    setUserData(null);
    setRepos([]);

    try {
      const response = await fetch(`https://api.github.com/users/${query}`);
      if (!response.ok) throw new Error("User not found");
      const data = await response.json();
      setUserData(data);
      fetchRepositories(data.repos_url);
    } catch (err) {
      setError(true);
    }
  }

  async function fetchRepositories(reposUrl) {
    setLoadingRepos(true);
    try {
      const response = await fetch(reposUrl + "?per_page=6");
      const data = await response.json();
      setRepos(data);
    } catch (err) {
      setRepos([]);
    } finally {
      setLoadingRepos(false);
    }
  }

  function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short", 
      day: "numeric",
    });
  }

  return (
    <> 
    <div className="container">
      <Header />
      <SearchBar
        searchInput={searchInput}
        setSearchInput={setSearchInput}
        onSearch={() => searchUser()}
      />
      {userData && (
        <ProfileCard
          userData={userData}
          repos={repos}
          loadingRepos={loadingRepos}
          formatDate={formatDate}
        />
      )}
      <ErrorMessage visible={error} />
    </div>
    </>
  );
}
