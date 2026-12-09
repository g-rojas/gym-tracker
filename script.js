const workouts = JSON.parse(localStorage.getItem("workouts")) || [];

document
  .getElementById("submit-workout")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    const newWorkout = {
      date: event.target.date.value,
      exercise: event.target.exercise.value,
      weight: Number(event.target.weight.value),
    };
    workouts.push(newWorkout);
    localStorage.setItem("workouts", JSON.stringify(workouts));
    renderWorkouts();
  });

document.getElementById("filter").addEventListener("input", renderWorkouts);

function renderWorkouts() {
  const list = document.getElementById("workout-list");
  const filterText = document.getElementById("filter").value.toLowerCase();
  const filtered = workouts.filter((workout) =>
    workout.exercise.toLowerCase().includes(filterText),
  );
  list.innerHTML = "";
  for (const workout of filtered) {
    const li = document.createElement("li");

    li.textContent = `${workout.exercise} - ${workout.weight} lbs - ${workout.date}`;
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    li.appendChild(deleteButton);
    deleteButton.addEventListener("click", function () {
      const index = workouts.indexOf(workout);
      workouts.splice(index, 1);
      localStorage.setItem("workouts", JSON.stringify(workouts));
      renderWorkouts();
    });
    list.appendChild(li);
  }
}

renderWorkouts();
