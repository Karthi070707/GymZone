<?php
session_start();
include 'connect.php';

if (!isset($_SESSION['user_id'])) {
    header("Location: login.php");
    exit();
}

$user_id = $_SESSION['user_id'];
$stmt = $conn->prepare("SELECT fName, lName, email FROM users WHERE id = ?");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$result = $stmt->get_result();
$user = $result->fetch_assoc(); 
$stmt->close();
$conn->close();
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Weekly Gym Planner</title>
  <link rel="stylesheet" href="index.css">
</head>
<body>
  
  <button class="logout" onclick="logout()">Logout</button>


  <h1>🏋️ Weekly Gym Routine Planner</h1>
  <div class="user-info">
  <h2>Welcome, <?php echo htmlspecialchars($user['fName']); ?> 👋</h2>
</div>
  <div class="weekly-progress">
  <b>Weekly Progress:</b>
  <span id="weekly-progress-text">0%</span>

  <div class="progress-track">
    <div id="weekly-progress-bar"></div>
  </div>
</div>


  <p class="quote">
  “Fitness, the art of showing respect to yourself. - Karthik”
  </p>

  <div class="container">
    <div class="days">
      <h2>Select a Day</h2>
      <ul id="day-list">
        <li onclick="showExercises('Monday')">Monday</li>
        <li onclick="showExercises('Tuesday')">Tuesday</li>
        <li onclick="showExercises('Wednesday')">Wednesday</li>
        <li onclick="showExercises('Thursday')">Thursday</li>
        <li onclick="showExercises('Friday')">Friday</li>
        <li onclick="showExercises('Saturday')">Saturday</li>
        <li onclick="showExercises('Sunday')">Sunday</li>
      </ul>
    </div>

    <div class="exercises">
      <h2 id="day-title">Choose a Day</h2>
      <div id="progress-box" style="display:none; margin-bottom:10px;">
        <label><b>Progress:</b> <span id="progress-text">0%</span></label>
        <div style="background:#ddd; width:100%; height:10px; border-radius:5px;">
          <div id="progress-bar" style="height:10px; width:0%; background:green; border-radius:5px;"></div>
        </div>
      </div>
      <ul id="exercise-list"></ul>
    </div>
  </div>

  <footer>
    <p>🏋️ Welcome to the Gym – Train Hard, Stay Strong! 💪</p>
    <h4>Contact: 
      <a href="mailto:karthiktokala07@gmail.com">fitness40@gmail.com</a>
    </h4>
  </footer>

  <script src="index.js"></script>
</body>
</html>
