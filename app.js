// Create Dino Constructor
/**
 * Represents a Dinosaur and its characteristics.
 * 
 * @class
 * @classdesc
 * The Dino class models a dinosaur with its biological and historical characteristics.
 * Provides methods for comparing its attributes (weight, height, diet) to a human's,
 * and for generating facts about the dinosaur.
 * 
 * @property {string} species - The species name of the dinosaur.
 * @property {number} weight - The weight of the dinosaur in pounds.
 * @property {number} height - The height of the dinosaur in inches.
 * @property {string} diet - The diet of the dinosaur (e.g., "herbavor", "carnivor", etc.).
 * @property {string} where - The region where the dinosaur lived.
 * @property {string} when - The time period when the dinosaur lived.
 * @property {string} fact - An interesting fact about the dinosaur.
 */
class Dino {
    /**
     * Creates an instance of Dino.
     * @constructor
     * @param {string} species - The species name of the dinosaur.
     * @param {number} weight - The weight of the dinosaur (in lbs).
     * @param {number} height - The height of the dinosaur (in inches).
     * @param {string} diet - The dinosaur's diet.
     * @param {string} where - Where the dinosaur lived.
     * @param {string} when - When the dinosaur lived.
     * @param {string} fact - An interesting fact about the dinosaur.
     */
    constructor(species, weight, height, diet, where, when, fact) {
        this.species = species;
        this.weight = weight;
        this.height = height;
        this.diet = diet;
        this.where = where;
        this.when = when;
        this.fact = fact;
    }

    // Create Dino Compare Method 1
    /**
     * Compares the weight of the Dino with a human's weight.
     * Weight is expected in lbs.
     * @param {number} humanWeight - The weight of the human in lbs.
     * @returns {string} Comparative statement about weights.
     */
    compareWeight(humanWeight) {
        const ratio = (this.weight / humanWeight).toFixed(1);
        if (this.weight > humanWeight) {
            return `${this.species} weighed ${ratio}x more than you!`;
        } else if (this.weight < humanWeight) {
            return `You weigh ${(humanWeight / this.weight).toFixed(1)}x more than ${this.species}!`;
        } else {
            return `You weigh the same as ${this.species}!`;
        }
    }

    // Create Dino Compare Method 2
    /**
     * Compares the height of the Dino with a human's height.
     * Height is expected in inches.
     * @param {number} humanHeight - The height of the human in inches.
     * @returns {string} Comparative statement about heights.
     */
    compareHeight(humanHeight) {
        const ratio = (this.height / humanHeight).toFixed(1);
        if (this.height > humanHeight) {
            return `${this.species} was ${ratio}x taller than you!`;
        } else if (this.height < humanHeight) {
            return `You are ${(humanHeight / this.height).toFixed(1)}x taller than ${this.species}!`;
        } else {
            return `You are the same height as ${this.species}!`;
        }
    }

    // Create Dino Compare Method 3
    /**
     * Compares the diet of the Dino to the provided human diet.
     * @param {string} humanDiet - The diet of the human to compare (e.g., "herbavor", "omnivor", "carnivor").
     * @returns {string} Comparative statement about diets.
     */
    compareDiet(humanDiet) {
        if (this.diet.toLowerCase() === humanDiet.toLowerCase()) {
            return `You and ${this.species} share the same diet: ${this.diet}`;
        } else {
            return `${this.species} was a ${this.diet}, but you are a ${humanDiet}`;
        }
    }

    // Get random fact from available facts
    /**
     * Returns a random fact about the Dino.
     * The fact may involve a comparison with the provided human,
     * or an interesting fixed fact about the species, location, or time period.
     * For the species "Pigeon", a specific fact is always returned.
     * 
     * @param {Object} human - An object representing the human for comparison.
     * @param {number} human.weight - The weight of the human in lbs.
     * @param {number} human.height - The height of the human in inches.
     * @param {string} human.diet - The diet of the human (e.g., "herbavor", "omnivor", "carnivor").
     * @returns {string} A random fact or comparison statement about the Dino.
     */
    getRandomFact(human) {
        const facts = [
            this.fact,
            this.compareWeight(human.weight),
            this.compareHeight(human.height),
            this.compareDiet(human.diet),
            `${this.species} lived in ${this.where}`,
            `${this.species} lived during the ${this.when} period`
        ];
        
        // Special case for Pigeon
        if (this.species === 'Pigeon') {
            return 'All birds are Dinosaurs.';
        }
        
        return facts[Math.floor(Math.random() * facts.length)];
    }
}

// Create Human Object
/**
 * Represents a Human and their characteristics.
 * 
 * @class
 * @classdesc
 * The Human class models a human with their physical attributes and diet.
 * 
 * @property {string} name - The name of the human.
 * @property {number} height - The height of the human in inches.
 * @property {number} weight - The weight of the human in pounds.
 * @property {string} diet - The diet of the human (e.g., "herbavor", "omnivor", "carnivor").
 */
class Human {
    /**
     * Creates an instance of Human.
     * @constructor
     * @param {string} name - The name of the human.
     * @param {number} feet - The height in feet.
     * @param {number} inches - The height in inches.
     * @param {number} weight - The weight in pounds.
     * @param {string} diet - The diet of the human.
     */
    constructor(name, feet, inches, weight, diet) {
        this.name = name;
        this.height = (feet * 12) + inches; // Convert to inches
        this.weight = weight;
        this.diet = diet;
    }
}

// Array to hold all dino objects
let dinos = [];
let human = null;
let dinosLoaded = false;

// Use IIFE to get human data from form
(function() {
    // Load dino data
    fetch('dino.json')
        .then(response => response.json())
        .then(data => {
            // Create Dino Objects
            dinos = data.Dinos.map(dino => {
                return new Dino(
                    dino.species,
                    dino.weight,
                    parseInt(dino.height), // Ensure height is a number
                    dino.diet,
                    dino.where,
                    dino.when,
                    dino.fact
                );
            });
            dinosLoaded = true;
        })
        .catch(error => console.error('Error loading dino data:', error));
})();

// Generate Tiles for each Dino in Array
/**
 * @description Generates and displays tiles for each dinosaur and the human in a grid layout.
 * The human tile is inserted in the middle of the dinosaur tiles.
 * Each dinosaur tile displays a random fact or comparison with the human.
 */
function generateTiles() {
    const grid = document.querySelector('#grid');
    if (!grid) {
        console.error('Grid element not found');
        return;
    }
    
    grid.innerHTML = ''; // Clear grid
    grid.style.display = 'flex'; // Show grid when generating tiles
    
    // Ensure human object is created
    if (!human) {
        console.error('Human object not created');
        return;
    }
    
    if (!Array.isArray(dinos) || dinos.length === 0) {
        console.error(`No dino data loaded`);
        return;
    }

    // Dynamically insert human tile in the middle of tiles array
    const totalTiles = dinos.length + 1; // Number of dinos + 1 human
    const humanIndex = Math.floor(totalTiles / 2); // For odd or even, middle
    const tiles = [...dinos];
    tiles.splice(humanIndex, 0, human);

    // Dynamically render title based on total length
    const mainHeader = document.querySelector('header h1');
    if (mainHeader) {
        mainHeader.textContent = `Dinosaurs (${totalTiles})`;
    }
    
    tiles.forEach((item, index) => {
        try {
            const gridItem = document.createElement('div');
            gridItem.className = 'grid-item';
            
            const title = document.createElement('h3');
            const image = document.createElement('img');
            const fact = document.createElement('p');
            
            if (item instanceof Human) {
                // Human tile
                title.textContent = item.name;
                image.src = `images/human.png`;
                image.alt = item.name;
                gridItem.appendChild(title);
                gridItem.appendChild(image);
                // No fact for human
            } else {
                // Dino tile
                title.textContent = item.species;
                // Map species names to image file names
                let imageName = item.species.toLowerCase();
                // Handle special case for Tyrannosaurus Rex (has space in filename)
                if (imageName === 'tyrannosaurus rex') {
                    imageName = 'tyrannosaurus rex';
                }
                image.src = `images/${imageName}.png`;
                image.alt = item.species;
                
                fact.textContent = item.getRandomFact(human);
                
                gridItem.appendChild(title);
                gridItem.appendChild(image);
                gridItem.appendChild(fact);
            }
            
            grid.appendChild(gridItem);
        } catch (error) {
            console.error(`Error creating tile ${index + 1}:`, error);
        }
    });
}

// Remove form from screen
/**
 * @description Hides the form from the screen after user submission.
 */
function removeForm() {
    const form = document.querySelector('#dino-compare');
    if (form) {
        form.style.display = 'none';
    }
}

// On button click, prepare and display infographic
document.addEventListener('DOMContentLoaded', function() {
    // Hide grid initially
    const grid = document.querySelector('#grid');
    if (grid) {
        grid.style.display = 'none';
    }
    
    const btn = document.querySelector('#btn');
    const form = document.querySelector('#dino-compare');
    
    if (!btn || !form) {
        console.error('Button or form not found');
        return;
    }
    
    // Prevent form submission - multiple handlers to ensure it works
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        return false;
    });
    
    // Also prevent submit on form itself
    form.onsubmit = function(e) {
        e.preventDefault();
        e.stopPropagation();
        return false;
    };
    
    // Make button clickable
    btn.style.cursor = 'pointer';
    btn.setAttribute('role', 'button');
    btn.setAttribute('tabindex', '0');
    
    // Get form values - DRY principle
    /**
     * @description Extracts and returns form values from the dino-compare form.
     * @returns {Object} An object containing name, feet, inches, weight, and diet.
     */
    function getFormValues() {
        const form = document.getElementById('dino-compare');
        const formData = new FormData(form);
        return {
            name: (formData.get('name') || '').trim(),
            feet: parseInt(formData.get('feet')) || 0,
            inches: parseInt(formData.get('inches')) || 0,
            weight: parseInt(formData.get('weight')) || 0,
            diet: formData.get('diet') || ''
        };
    }
    
    // Validate form data - DRY principle
    /**
     * @description Validates that required form fields are filled in.
     * @param {Object} formValues - The form values to validate.
     * @returns {boolean} True if validation passes, false otherwise.
     */
    function validateFormData(formValues) {
        const { name, feet, inches, weight } = formValues;
        if (!name || (!feet && !inches) || !weight) {
            alert('Please fill in all required fields.');
            return false;
        }
        return true;
    }
    
    // Handle button click (assumes form data is already validated)
    /**
     * @description Handles the compare button click, creates a Human object,
     * and generates tiles once dinosaur data is loaded.
     */
    function handleCompare() {
        const formValues = getFormValues();
        
        // Create Human Object
        human = new Human(formValues.name, formValues.feet, formValues.inches, formValues.weight, formValues.diet);
        
        // Wait for dinos to be loaded
        function proceedIfDinosReady() {
            if (dinosLoaded && dinos.length > 0) {
                removeForm();
                generateTiles();
            } else {
                // Use a single requestAnimationFrame as a retry, up to a max overall timeout
                const startTime = Date.now();
                function waitForDinos() {
                    if (dinosLoaded && dinos.length > 0) {
                        removeForm();
                        generateTiles();
                    } else if (Date.now() - startTime > 5000) {
                        alert('Error: Dinosaur data failed to load. Please refresh the page.');
                    } else {
                        requestAnimationFrame(waitForDinos);
                    }
                }
                waitForDinos();
            }
        }
        proceedIfDinosReady();
    }
    
    // Improved event listeners with streamlined validation enforcement
    /**
     * @description Validates form data and triggers comparison if valid.
     * @param {Event} e - The event object.
     * @returns {boolean} False to prevent default behavior.
     */
    function validateAndCompare(e) {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        const formValues = getFormValues();
        if (!validateFormData(formValues)) {
            return false;
        }
        handleCompare();
        return false;
    }

    btn.addEventListener('click', validateAndCompare);

    // Keyboard support: Enter or Space triggers validate and compare
    btn.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            validateAndCompare(e);
        }
    });

    // Defensive: Prevent default submission actions
    btn.addEventListener('mousedown', function(e) {
        e.preventDefault();
        e.stopPropagation();
    });
    btn.addEventListener('mouseup', function(e) {
        e.preventDefault();
        e.stopPropagation();
    });
});
