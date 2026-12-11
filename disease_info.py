
def info(name, description, symptoms, treatment, prevention):
    return {
        "disease_name": name,
        "description": description,
        "symptoms": symptoms,
        "treatment": treatment,
        "prevention": prevention
    }


DISEASE_INFO = {

    # APPLE
    "Apple___Apple_scab": info(
        "Apple Scab",
        "A fungal disease affecting apple leaves and fruits.",
        ["Olive-green leaf spots", "Dark scabby fruit lesions", "Yellowing and leaf drop"],
        ["Remove infected leaves and fruit", "Use locally approved fungicides as directed"],
        ["Remove fallen leaves", "Prune for good air circulation", "Use resistant varieties"]
    ),

    "Apple___Black_rot": info(
        "Apple Black Rot",
        "A fungal disease that damages apple leaves, branches and fruits.",
        ["Circular brown leaf spots", "Dark fruit rot", "Dead branches"],
        ["Remove infected fruits and branches", "Maintain orchard sanitation"],
        ["Remove dead wood", "Avoid plant injuries", "Monitor trees regularly"]
    ),

    "Apple___Cedar_apple_rust": info(
        "Apple Cedar Apple Rust",
        "A fungal disease that affects apple leaves and sometimes fruits.",
        ["Orange-yellow leaf spots", "Small dark structures under leaves", "Premature leaf drop"],
        ["Remove severely infected plant parts", "Seek locally approved disease management advice"],
        ["Remove nearby infected cedar hosts where practical", "Grow resistant varieties"]
    ),

    "Apple___healthy": info(
        "Healthy Apple Plant",
        "The apple leaf appears healthy without visible disease symptoms.",
        ["Green leaves", "No visible disease spots", "Normal leaf appearance"],
        ["No disease treatment is required", "Continue regular plant care"],
        ["Provide adequate sunlight", "Water appropriately", "Monitor leaves regularly"]
    ),

    # BLUEBERRY
    "Blueberry___healthy": info(
        "Healthy Blueberry Plant",
        "The blueberry leaf appears healthy without visible disease symptoms.",
        ["Healthy green leaves", "No visible disease spots", "Normal growth"],
        ["No disease treatment is required", "Continue regular plant care"],
        ["Maintain suitable soil conditions", "Water appropriately", "Monitor plants regularly"]
    ),

    # CHERRY
    "Cherry_(including_sour)___Powdery_mildew": info(
        "Cherry Powdery Mildew",
        "A fungal disease that produces powdery growth on cherry leaves and shoots.",
        ["White powdery patches", "Curled leaves", "Distorted young shoots"],
        ["Remove badly infected plant parts", "Use approved fungicides as directed"],
        ["Provide good air circulation", "Avoid excessive nitrogen", "Monitor new growth"]
    ),

    "Cherry_(including_sour)___healthy": info(
        "Healthy Cherry Plant",
        "The cherry leaf appears healthy without visible disease symptoms.",
        ["Green leaves", "No powdery growth", "Normal leaf shape"],
        ["No disease treatment is required", "Continue regular plant care"],
        ["Provide proper sunlight", "Maintain soil health", "Monitor leaves regularly"]
    ),

    # CORN
    "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot": info(
        "Corn Gray Leaf Spot",
        "A fungal disease that causes gray lesions on corn leaves.",
        ["Long rectangular gray spots", "Lesions between leaf veins", "Yellowing and drying leaves"],
        ["Remove heavily infected crop debris", "Use locally approved management practices"],
        ["Practice crop rotation", "Use resistant hybrids", "Maintain field sanitation"]
    ),

    "Corn_(maize)___Common_rust": info(
        "Corn Common Rust",
        "A fungal disease that produces rust-colored pustules on corn leaves.",
        ["Small reddish-brown pustules", "Pustules on both leaf surfaces", "Yellowing in severe infections"],
        ["Use resistant corn varieties", "Seek local agricultural guidance for severe infection"],
        ["Monitor crops regularly", "Grow resistant hybrids", "Maintain field health"]
    ),

    "Corn_(maize)___Northern_Leaf_Blight": info(
        "Corn Northern Leaf Blight",
        "A fungal disease that causes long, cigar-shaped lesions on corn leaves.",
        ["Long gray-green leaf lesions", "Brown or tan dried areas", "Premature leaf drying"],
        ["Remove infected crop residues", "Use resistant hybrids", "Follow local agricultural advice"],
        ["Practice crop rotation", "Maintain field sanitation", "Use disease-resistant seeds"]
    ),

    "Corn_(maize)___healthy": info(
        "Healthy Corn Plant",
        "The corn leaf appears healthy without visible disease symptoms.",
        ["Green leaves", "No visible lesions", "Normal plant growth"],
        ["No disease treatment is required", "Continue regular crop care"],
        ["Provide adequate water", "Maintain soil fertility", "Monitor crops regularly"]
    ),

    # GRAPE
    "Grape___Black_rot": info(
        "Grape Black Rot",
        "A fungal disease that damages grape leaves, stems and berries.",
        ["Brown circular leaf spots", "Black fruit rot", "Shriveled berries"],
        ["Remove infected berries and leaves", "Improve vineyard sanitation"],
        ["Prune for air circulation", "Remove fallen plant debris", "Monitor vines regularly"]
    ),

    "Grape___Esca_(Black_Measles)": info(
        "Grape Esca (Black Measles)",
        "A complex grapevine disease associated with wood-infecting fungi.",
        ["Tiger-stripe leaf patterns", "Dark spots on berries", "Wood discoloration"],
        ["Remove severely affected plant parts where appropriate", "Seek expert vineyard management advice"],
        ["Use healthy planting material", "Protect pruning wounds", "Maintain vineyard sanitation"]
    ),

    "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)": info(
        "Grape Leaf Blight",
        "A fungal disease that causes leaf spots and damage to grape foliage.",
        ["Brown leaf spots", "Dark patches on leaves", "Premature leaf drying"],
        ["Remove infected leaves", "Use locally approved disease management practices"],
        ["Improve air circulation", "Remove fallen leaves", "Avoid excessive leaf wetness"]
    ),

    "Grape___healthy": info(
        "Healthy Grape Plant",
        "The grape leaf appears healthy without visible disease symptoms.",
        ["Green leaves", "No visible leaf spots", "Normal vine growth"],
        ["No disease treatment is required", "Continue regular vine care"],
        ["Prune vines properly", "Maintain soil health", "Monitor leaves regularly"]
    ),

    # ORANGE
    "Orange___Haunglongbing_(Citrus_greening)": info(
        "Citrus Greening (Huanglongbing)",
        "A serious bacterial disease that affects citrus trees and reduces fruit quality.",
        ["Blotchy yellow leaves", "Asymmetrical leaf patterns", "Small or misshapen fruits"],
        ["Consult a local citrus specialist", "Manage the insect vector according to local guidance", "Remove severely affected trees where advised"],
        ["Use certified healthy planting material", "Monitor for psyllid insects", "Follow local citrus disease management guidance"]
    ),

    # PEACH
    "Peach___Bacterial_spot": info(
        "Peach Bacterial Spot",
        "A bacterial disease affecting peach leaves, twigs and fruits.",
        ["Small dark leaf spots", "Yellowing around spots", "Fruit lesions"],
        ["Remove severely infected plant material", "Seek locally approved management advice"],
        ["Use resistant varieties", "Maintain tree health", "Avoid unnecessary leaf wetness"]
    ),

    "Peach___healthy": info(
        "Healthy Peach Plant",
        "The peach leaf appears healthy without visible disease symptoms.",
        ["Green leaves", "No visible spots", "Normal leaf appearance"],
        ["No disease treatment is required", "Continue regular plant care"],
        ["Provide proper sunlight", "Water appropriately", "Monitor leaves regularly"]
    ),

    # PEPPER
    "Pepper,_bell___Bacterial_spot": info(
        "Bell Pepper Bacterial Spot",
        "A bacterial disease that affects pepper leaves, stems and fruits.",
        ["Small dark leaf spots", "Yellowing leaves", "Raised fruit lesions"],
        ["Remove infected plant material", "Use healthy seeds and seedlings", "Seek agricultural advice"],
        ["Avoid overhead watering", "Practice crop rotation", "Use disease-free seeds"]
    ),

    "Pepper,_bell___healthy": info(
        "Healthy Bell Pepper Plant",
        "The bell pepper leaf appears healthy without visible disease symptoms.",
        ["Green leaves", "No visible spots", "Normal plant growth"],
        ["No disease treatment is required", "Continue regular plant care"],
        ["Provide adequate sunlight", "Water appropriately", "Monitor plants regularly"]
    ),

    # POTATO
    "Potato___Early_blight": info(
        "Potato Early Blight",
        "A fungal disease that causes leaf and stem damage in potato plants.",
        ["Brown spots with concentric rings", "Yellowing leaves", "Premature leaf drying"],
        ["Remove infected plant debris", "Use approved fungicides as directed when necessary"],
        ["Practice crop rotation", "Use healthy seed potatoes", "Maintain proper plant spacing"]
    ),

    "Potato___Late_blight": info(
        "Potato Late Blight",
        "A serious disease caused by a fungus-like organism that affects potato foliage and tubers.",
        ["Dark water-soaked leaf patches", "Brown or black lesions", "White growth under leaves in humid conditions"],
        ["Remove infected plant parts", "Seek prompt agricultural advice", "Use locally approved treatments as directed"],
        ["Use healthy seed potatoes", "Avoid overhead irrigation", "Remove infected crop debris"]
    ),

    "Potato___healthy": info(
        "Healthy Potato Plant",
        "The potato leaf appears healthy without visible disease symptoms.",
        ["Green leaves", "No visible disease spots", "Normal plant growth"],
        ["No disease treatment is required", "Continue regular crop care"],
        ["Use healthy seed potatoes", "Maintain soil health", "Monitor crops regularly"]
    ),

    # RASPBERRY
    "Raspberry___healthy": info(
        "Healthy Raspberry Plant",
        "The raspberry leaf appears healthy without visible disease symptoms.",
        ["Green leaves", "No visible disease spots", "Normal growth"],
        ["No disease treatment is required", "Continue regular plant care"],
        ["Prune plants properly", "Maintain soil moisture", "Monitor leaves regularly"]
    ),

    # SOYBEAN
    "Soybean___healthy": info(
        "Healthy Soybean Plant",
        "The soybean leaf appears healthy without visible disease symptoms.",
        ["Green leaves", "No visible disease spots", "Normal plant growth"],
        ["No disease treatment is required", "Continue regular crop care"],
        ["Maintain soil fertility", "Provide suitable irrigation", "Monitor crops regularly"]
    ),

    # SQUASH
    "Squash___Powdery_mildew": info(
        "Squash Powdery Mildew",
        "A fungal disease that produces white powdery growth on squash leaves.",
        ["White powdery patches", "Yellowing leaves", "Drying and curling leaves"],
        ["Remove severely affected leaves", "Use locally approved fungicides as directed"],
        ["Provide good air circulation", "Avoid excessive nitrogen", "Monitor plants regularly"]
    ),

    # STRAWBERRY
    "Strawberry___Leaf_scorch": info(
        "Strawberry Leaf Scorch",
        "A fungal disease that causes reddish-brown damage to strawberry leaves.",
        ["Small dark purple spots", "Brown scorched leaf areas", "Drying leaf margins"],
        ["Remove infected leaves", "Improve plant spacing", "Seek local disease management advice"],
        ["Use healthy planting material", "Remove old leaves", "Maintain proper field sanitation"]
    ),

    "Strawberry___healthy": info(
        "Healthy Strawberry Plant",
        "The strawberry leaf appears healthy without visible disease symptoms.",
        ["Green leaves", "No visible leaf spots", "Normal plant growth"],
        ["No disease treatment is required", "Continue regular plant care"],
        ["Provide adequate sunlight", "Maintain soil moisture", "Monitor plants regularly"]
    ),

    # TOMATO
    "Tomato___Bacterial_spot": info(
        "Tomato Bacterial Spot",
        "A bacterial disease that affects tomato leaves, stems and fruits.",
        ["Small dark leaf spots", "Yellowing around spots", "Raised fruit lesions"],
        ["Remove infected plant debris", "Use healthy seeds and seedlings", "Seek agricultural guidance"],
        ["Avoid overhead watering", "Practice crop rotation", "Use disease-free seeds"]
    ),

    "Tomato___Early_blight": info(
        "Tomato Early Blight",
        "Early blight is a fungal disease that affects tomato leaves, stems and fruits.",
        ["Brown circular spots on leaves", "Yellowing around infected areas", "Concentric ring patterns", "Leaves may dry and fall"],
        ["Remove infected leaves", "Use suitable registered fungicides as directed on the label", "Avoid wetting leaves during watering"],
        ["Maintain proper plant spacing", "Practice crop rotation", "Remove infected plant debris", "Water near the soil instead of leaves"]
    ),

    "Tomato___Late_blight": info(
        "Tomato Late Blight",
        "Late blight is a serious disease caused by a fungus-like organism that affects tomato plants.",
        ["Dark water-soaked leaf patches", "Brown or black lesions", "White growth under leaves in humid conditions", "Rapid leaf damage"],
        ["Remove infected plant parts", "Use an appropriate registered treatment as directed", "Seek agricultural expert advice"],
        ["Use healthy planting material", "Avoid overhead irrigation", "Maintain good air circulation", "Remove infected plant debris"]
    ),

    "Tomato___Leaf_Mold": info(
        "Tomato Leaf Mold",
        "A fungal disease that commonly develops under humid conditions.",
        ["Yellow patches on upper leaf surfaces", "Olive-green mold under leaves", "Leaf curling and drying"],
        ["Remove infected leaves", "Improve ventilation", "Use locally approved treatments when needed"],
        ["Reduce humidity around plants", "Provide proper spacing", "Avoid overhead watering"]
    ),

    "Tomato___Septoria_leaf_spot": info(
        "Tomato Septoria Leaf Spot",
        "A fungal disease that causes numerous small spots on tomato leaves.",
        ["Small circular spots", "Gray centers with dark borders", "Yellowing and leaf drop"],
        ["Remove infected lower leaves", "Use approved fungicides as directed when necessary"],
        ["Practice crop rotation", "Avoid overhead watering", "Remove plant debris"]
    ),

    "Tomato___Spider_mites Two-spotted_spider_mite": info(
        "Tomato Spider Mites",
        "A pest infestation caused by tiny mites that feed on tomato leaves.",
        ["Tiny yellow or white leaf speckles", "Fine webbing under leaves", "Bronze or dry leaves"],
        ["Remove heavily infested leaves", "Use appropriate locally approved mite management methods", "Seek agricultural guidance"],
        ["Inspect the underside of leaves", "Maintain suitable plant moisture", "Encourage natural predators"]
    ),

    "Tomato___Target_Spot": info(
        "Tomato Target Spot",
        "A fungal disease that causes circular target-like lesions on tomato leaves and fruits.",
        ["Brown circular spots", "Concentric rings in lesions", "Yellowing and leaf damage"],
        ["Remove infected leaves", "Improve air circulation", "Use approved treatments as directed"],
        ["Maintain proper plant spacing", "Avoid overhead watering", "Remove crop debris"]
    ),

    "Tomato___Tomato_Yellow_Leaf_Curl_Virus": info(
        "Tomato Yellow Leaf Curl Virus",
        "A viral disease commonly spread by whiteflies.",
        ["Upward curling leaves", "Yellowing leaf margins", "Stunted plant growth", "Reduced fruit production"],
        ["Remove severely infected plants where advised", "Manage whiteflies using local agricultural guidance"],
        ["Use resistant varieties", "Control whiteflies", "Remove infected plants promptly"]
    ),

    "Tomato___Tomato_mosaic_virus": info(
        "Tomato Mosaic Virus",
        "A viral disease that affects tomato leaves and reduces plant growth.",
        ["Light and dark green mosaic patterns", "Leaf distortion", "Stunted growth"],
        ["Remove infected plants", "Clean tools and equipment", "Avoid handling healthy plants after infected plants"],
        ["Use certified seeds", "Disinfect gardening tools", "Control weeds and plant debris"]
    ),

    "Tomato___healthy": info(
        "Healthy Tomato Plant",
        "The tomato leaf appears healthy without visible disease symptoms.",
        ["Green leaves", "No visible disease spots", "Normal leaf appearance"],
        ["No disease treatment is required", "Continue regular plant care"],
        ["Provide adequate sunlight", "Water appropriately", "Monitor leaves regularly", "Maintain soil health"]
    )
}


def get_disease_info(disease_name):
    return DISEASE_INFO.get(disease_name, {
        "disease_name": disease_name.replace("___", " - ").replace("_", " "),
        "description": "Detailed information is not available for this disease yet.",
        "symptoms": ["Consult an agricultural expert for confirmation."],
        "treatment": ["Seek appropriate agricultural guidance."],
        "prevention": ["Monitor the plant regularly."]
    })
