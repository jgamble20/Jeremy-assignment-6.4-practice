window.addEventListener("DOMContentLoaded", () => {
    const nameInput = document.getElementById("nameInput");
    const createUserBtn = document.getElementById("createUserBtn");
    const addHobbyBtn = document.getElementById("addHobbyBtn");
    const showHobbiesBtn = document.getElementById("showHobbiesBtn");
    const output = document.getElementById("output");
    const hobbyList = document.getElementById("hobbyList");
    // Object 
    let user = null;

    createUserBtn.addEventListener("click", () => {
        const name = nameInput.value.trim();

        if (!name) {
            output.textContent = "Please enter a name.";
            return;
        }

        user = {
            name: name,
            hobbies: [],  // Array inside object

            // Object Method
            greet() {
                return `Hello, my name is ${this.name}!`;
            }
        };
        output.textContent = user.greet();
    });
    
    // Array Method: push and map
    
    addHobbyBtn.addEventListener("click", () => {
        if (!user) {
            output.textContent = "Create a user first.";
            return;
        }
        const newHobby = `Hobby ${user.hobbies.length + 1}`;
        user.hobbies.push(newHobby);  // Array method

        output.textContent = `${newHobby} added!`;
    });
    
    showHobbiesBtn.addEventListener("click", () => {
        if (!user || user.hobbies.length === 0) {
            output.textContent = "No hobbies to display.";
            return;
        }

        hobbyList.innerHTML = "";

        const hobbyItems = user.hobbies.map(hobby => {
            return `<li>${hobby}</li>`;
        });

        hobbyList.innerHTML = hobbyItems.join("");
        output.textContent = "Here are your hobbies:";
    });

});
