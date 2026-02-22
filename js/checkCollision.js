let coinsCollected = 0; // Counter for collected coins
let lastDamageTime = 0; // Cooldown timer for health decrement

// Add this function to create the coin info container and icons
function createCoinInfoContainer() {
  const coinInfoContainer = document.createElement("div");
  coinInfoContainer.id = "coin-info-container";
  coinInfoContainer.className = "coin-info-container";

  for (let i = 1; i <= 7; i++) {
    const iconDiv = document.createElement("div");
    iconDiv.className = "icons ";
    iconDiv.setAttribute("data-coin", i);
    iconDiv.id = "coin" + i;

    const img = document.createElement("img");
    img.src = `./assets/icons/${i}.png`; // Corrected the image source syntax

    iconDiv.appendChild(img);
    coinInfoContainer.appendChild(iconDiv);
  }

  document.body.appendChild(coinInfoContainer); // Append the container to the body
}

function checkCollision(
  thePlane,
  theCoins,
  theEnemies,
  theMissiles,
  score,
  health
) {
  if (thePlane.model) {
    const planeBB = new THREE.Box3().setFromObject(thePlane.model);
    let currentTime = performance.now(); // Get the current time
    let healthDecremented = false; // Flag to track if health has been decremented

    // HANDLING COINS COLLISION
    for (let i = theCoins.length - 1; i >= 0; i--) {
      if (theCoins[i]) {
        const coinBB = new THREE.Box3().setFromObject(theCoins[i].model);
        if (planeBB.intersectsBox(coinBB)) {
          score += 1;
          coinsCollected++; // Increment the coins collected counter
          theCoins[i].destroy();
          theCoins.splice(i, 1);
          document.getElementById("scoreboard").innerHTML =
            "HEALTH: " + health + " &emsp; SCORE: " + score;
          displayPortfolioInfo(coinsCollected); // Call to display portfolio info based on coin count
        }
      }
    }

    // HANDLING ENEMIES COLLISION
    for (let i = theEnemies.length - 1; i >= 0; i--) {
      if (theEnemies[i]) {
        const enemyBB = new THREE.Box3().setFromObject(theEnemies[i].model);
        if (
          planeBB.intersectsBox(enemyBB) &&
          !healthDecremented &&
          currentTime - lastDamageTime > 1000
        ) {
          if (health > 0) {
            // Only decrement health if it's above 0
            health -= 1; // Decrease health when colliding with an enemy
            healthDecremented = true; // Set the flag to true
            lastDamageTime = currentTime; // Update the time of last damage
            document.getElementById("scoreboard").innerHTML =
              "HEALTH: " + health + " &emsp; SCORE: " + score;
          }
        }
      }
    }

    // HANDLING MISSILES COLLISION
    for (let j = theMissiles.length - 1; j >= 0; j--) {
      if (theMissiles[j]) {
        const missileBB = new THREE.Box3().setFromObject(theMissiles[j].model);
        for (let i = theEnemies.length - 1; i >= 0; i--) {
          if (theEnemies[i]) {
            const enemyBB = new THREE.Box3().setFromObject(theEnemies[i].model);
            if (missileBB.intersectsBox(enemyBB)) {
              // Collision detected
              theEnemies[i].destroy(); // Destroy the enemy
              theMissiles[j].destroy(); // Destroy the missile
              theEnemies.splice(i, 1); // Remove enemy from the array
              theMissiles.splice(j, 1); // Remove missile from the array
              score += 10; // Increase score
              console.log("Missile hit enemy!"); // Debugging line
            }
          }
        }
      }
    }
  }

  // Check if health has dropped to 0
  if (health <= 0) {
    // Trigger game over logic
    document.getElementById("gameover").innerHTML = "YOU LOST";
    // Set a flag to indicate the game has ended
    gameEnded = true; // Ensure you have a gameEnded variable in your SceneManager
  }

  return [theCoins, theEnemies, theMissiles, score, health];
}

// Updated function to display portfolio information based on coins collected
function displayPortfolioInfo(coinsCollected) {
  const portfolioPopup = document.getElementById("portfolioPopup");
  const portfolioTitle = document.getElementById("portfolioTitle");
  const portfolioContent = document.getElementById("portfolioContent");

  let title = "";
  let content = "";

  if (coinsCollected === 1) {
    title = "Hello";
    content = "Good to see you here...Keep Playing, Happy Knowing";
  } else if (coinsCollected === 2) {
    title = "About : ";
    content = "I'm Swati Shukla, an AI/ML & Data Science enthusiast currently contributing to innovative projects at IIT Kanpur Development Foundation. Armed with an MSc in Informatics and BSc (Hons.) in Electronics from the University of Delhi, I bridge the gap between hardware intelligence and cloud-based AI solutions. My expertise spans Python-driven machine learning, computer vision, and full-stack development with React and Node.js. From building predictive models using LSTM/GRU networks to creating interactive data visualizations with Power BI, I transform complex datasets into actionable insights. My journey includes developing virtual learning environments during the pandemic and currently focuses on automating data enrichment pipelines using cutting-edge AI tools. Always excited to tackle challenging problems where data science meets real-world impact!";
  } else if (coinsCollected === 3) {
    title = "Experience : ";
    content = "1 Year of Experience";
  } else if (coinsCollected === 4) {
    title = "Download Resume";
    content = "Congratulations! You have collected 4 coins. Click the link below to download your resume.";
    content += '<a href="resume.pdf" download style="color: yellow; text-decoration: underline;">Download Resume</a>';
  } else if (coinsCollected === 5) {
    title = "Skills";
    content = '<div style="text-align: center; padding: 20px;"><h3 style="color: #FEFE5B; margin-bottom: 20px;">Technical Expertise</h3><div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 15px; max-width: 600px; margin: 0 auto;"><div style="background: rgba(255,255,255,0.1); padding: 15px; border-radius: 10px; border: 1px solid #FEFE5B;"><h4 style="color: #FEFE5B; margin: 0 0 8px 0; font-size: 14px;">AI/ML</h4><p style="color: white; font-size: 12px; margin: 0;">TensorFlow, PyTorch, Scikit-learn</p></div><div style="background: rgba(255,255,255,0.1); padding: 15px; border-radius: 10px; border: 1px solid #FEFE5B;"><h4 style="color: #FEFE5B; margin: 0 0 8px 0; font-size: 14px;">Computer Vision</h4><p style="color: white; font-size: 12px; margin: 0;">OpenCV, YOLO, CNN</p></div><div style="background: rgba(255,255,255,0.1); padding: 15px; border-radius: 10px; border: 1px solid #FEFE5B;"><h4 style="color: #FEFE5B; margin: 0 0 8px 0; font-size: 14px;">Data Analysis</h4><p style="color: white; font-size: 12px; margin: 0;">PowerBI, Tableau, SQL</p></div><div style="background: rgba(255,255,255,0.1); padding: 15px; border-radius: 10px; border: 1px solid #FEFE5B;"><h4 style="color: #FEFE5B; margin: 0 0 8px 0; font-size: 14px;">Web Development</h4><p style="color: white; font-size: 12px; margin: 0;">React, Node.js, Next.js</p></div><div style="background: rgba(255,255,255,0.1); padding: 15px; border-radius: 10px; border: 1px solid #FEFE5B;"><h4 style="color: #FEFE5B; margin: 0 0 8px 0; font-size: 14px;">AI Automation</h4><p style="color: white; font-size: 12px; margin: 0;">n8n, Napkin, GPT APIs</p></div><div style="background: rgba(255,255,255,0.1); padding: 15px; border-radius: 10px; border: 1px solid #FEFE5B;"><h4 style="color: #FEFE5B; margin: 0 0 8px 0; font-size: 14px;">Programming</h4><p style="color: white; font-size: 12px; margin: 0;">Python, JavaScript, C</p></div></div></div>';
  } else if (coinsCollected === 6) {
    title = "GitHub Profile";
    content = "Congratulations! You have collected 6 coins. Click the link below to visit my GitHub profile.";
    content += '<a href="https://github.com/swatishukla111" target="_blank" style="color: yellow; text-decoration: underline;">Visit GitHub Profile</a>';
  } else if (coinsCollected === 7) {
    title = "Projects";
    content = "<h3>Here are some of my projects:</h3><ul>";
    
    const projectsData = [
      {
        id: 1,
        name: "Stock Price Prediction System",
        description: "Developed a stock price prediction system using machine learning algorithms such as LSTM, GRU, and RNN",
        date: "2025-02-03",
      },
      {
        id: 2,
        name: "Heart Stroke Rate Analysis System using Power BI and Looker Studio",
        description: "Developed a heart stroke rate analysis system using Power BI and Looker Studio",
        date: "2026-02-04",
      },
      {
        id: 3,
        name: "Google Sheet enrichment system",
        description: "Developed a Google Sheet enrichment system using Artificial Intelligence tools such as n8n.",
        date: "2026-02-04",
      },
      {
        id: 4,
        name: "Fundus Dataset ML Model for Disease Detection",
        description: "Developed a machine learning model for disease detection such as diabetes & glaucoma using the Fundus dataset",
        date: "2024-04-04",
      },
      {
        id: 5,
        name: "Image Processing Web App (Django)",
        description: "Developed an image processing web application using Django that enhances image quality through cleaning, threshold adjustments, and parameter optimization for machine learning model training",
        date: "2024-04-04",
      },
      {
        id: 6,
        name: "Farmers' Website (MERN)",
        description: "Handled back-end integration for a MERN stack project.",
        date: "2024-06-06",
      },
      {
        id: 7,
        name: "Vlabs Development (HTML/CSS)",
        description: "Developed virtual labs during COVID",
        date: "2022-05-30",
      },
    ];

    projectsData.forEach(project => {
      content += `<li><strong>${project.name}</strong>: ${project.description} (Date: ${project.date})</li>`;
    });
    
    content += "</ul>"; // Close the unordered list
  }

  // Debugging output
  console.log("Title:", title);
  console.log("Content:", content);

  // Update the icons based on coins collected
  document.querySelectorAll(".icons").forEach((iconDiv, index) => {
    if (index < coinsCollected) {
      iconDiv.classList.remove("locked");
      iconDiv.classList.add("unlocked");
    } else {
      iconDiv.classList.remove("unlocked");
      iconDiv.classList.add("locked");
    }
  });

  if (title && content) {
    portfolioTitle.innerHTML = title;
    portfolioContent.innerHTML = content;
    portfolioPopup.classList.add("show");
    portfolioPopup.classList.remove("hide");
    portfolioPopup.style.display = "block";
    portfolioPopup.style.opacity = 0;

    setTimeout(() => {
      portfolioPopup.style.opacity = 1;
    }, 10);

    setTimeout(() => {
      portfolioPopup.classList.add("hide");
      setTimeout(() => {
        portfolioPopup.style.display = "none";
      }, 900); // Adjusted to match the hide transition
    }, 6000);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Call the function to create the coin info container when the game starts
  createCoinInfoContainer();

  document.querySelectorAll(".icons img").forEach((img) => {
    img.addEventListener("click", (event) => {
      const coinNumber = parseInt(
        event.target.parentElement.getAttribute("data-coin")
      );
      const score = parseInt(
        document.getElementById("scoreboard").innerHTML.split("SCORE: ")[1]
      );

      // Check if the score is sufficient to display the portfolio info
      if (score >= coinNumber) {
        displayPortfolioInfo(coinNumber);
      } else {
        // Optionally, you can alert the user or provide feedback
        alert("You need to collect more coins to view this information!");
      }
    });
  });
});
