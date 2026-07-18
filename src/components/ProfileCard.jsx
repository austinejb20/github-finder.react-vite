export default function ProfileCard({ userData, repos, loadingRepos, formatDate }) {
  const blogUrl = userData.blog
    ? userData.blog.startsWith("http") ? userData.blog : `https://${userData.blog}`
    : "#";
  const twitterUrl = userData.twitter_username
    ? `https://twitter.com/${userData.twitter_username}` : "#";

  return (
    <> 
    <div id="profile-container">
      {/* Profile Header */}
      <div className="profile-header">
        <img src={userData.avatar_url} alt="profile avatar" id="avatar" />
        <div className="profile-info">
          <h2 id="name">{userData.name || userData.login}</h2>
          <p id="username">@{userData.login}</p>
          <p className="bio">{userData.bio || "No bio available"}</p>
          <div className="location-date">
            <p><i className="fas fa-map-marker-alt"></i>
              <span id="location">{userData.location || "Not specified"}</span>
            </p>
            <p><i className="far fa-calendar-alt"></i>
              Joined <span id="joined-date">{formatDate(userData.created_at)}</span>
            </p>
          </div>
          <a id="profile-link" href={userData.html_url} target="_blank" className="btn" rel="noreferrer">
            View Profile
          </a>
        </div>
      </div>

      {/* Stats */}
      <div className="stats">
        <div className="stat"><i className="fas fa-users"></i>
          <span id="followers">{userData.followers}</span> followers
        </div>
        <div className="stat"><i className="fas fa-user-friends"></i>
          <span id="following">{userData.following}</span> following
        </div>
        <div className="stat"><i className="fas fa-code-branch"></i>
          <span id="repos">{userData.public_repos}</span> repositories
        </div>
      </div>

      {/* Additional Info */}
      <div className="additional-info">
        <div className="info-item" id="company-container">
          <i className="fas fa-building"></i>
          <span id="company">{userData.company || "Not specified"}</span>
        </div>
        <div className="info-item" id="blog-container">
          <i className="fas fa-link"></i>
          <a id="blog" href={blogUrl} className="blog" target="_blank" rel="noreferrer">
            {userData.blog || "No website"}
          </a>
        </div>
        <div className="info-item" id="twitter-container">
          <i className="fab fa-twitter"></i>
          <a id="twitter" href={twitterUrl} target="_blank" rel="noreferrer">
            {userData.twitter_username ? `@${userData.twitter_username}` : "No Twitter"}
          </a>
        </div>
      </div>

      {/* Repositories */}
      <div className="repos-section">
        <h3>Latest Repositories</h3>
        <div id="repos-container" className="repos-container">
          {loadingRepos ? (
            <div className="loading-repos">Loading repositories...</div>
          ) : repos.length === 0 ? (
            <div className="no-repos">No repositories found</div>
          ) : (
            repos.map((repo) => {
              const updatedAt = formatDate(repo.updated_at);
              return (
                <div className="repo-card" key={repo.id}>
                  <a href={repo.html_url} target="_blank" className="repo-name" rel="noreferrer">
                    <i className="fas fa-code-branch"></i> {repo.name}
                  </a>
                  <p className="repo-description">{repo.description || "No description available"}</p>
                  <div className="repo-meta">
                    {repo.language && (
                      <div className="repo-meta-item">
                        <i className="fas fa-circle"></i> {repo.language}
                      </div>
                    )}
                    <div className="repo-meta-item"><i className="fas fa-star"></i> {repo.stargazers_count}</div>
                    <div className="repo-meta-item"><i className="fas fa-code-fork"></i> {repo.forks_count}</div>
                    <div className="repo-meta-item"><i className="fas fa-history"></i> {updatedAt}</div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
    </>
  );
}
