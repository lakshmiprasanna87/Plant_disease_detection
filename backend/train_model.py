
import tensorflow as tf
from tensorflow.keras import layers, models
from tensorflow.keras.callbacks import BackupAndRestore, ModelCheckpoint

# PlantVillage dataset path
DATASET_PATH = r"C:\Users\pc\Downloads\archive\plantvillage dataset\color"

# Image settings
IMAGE_SIZE = (128, 128)
BATCH_SIZE = 32
SEED = 42

# Load training dataset
train_dataset = tf.keras.utils.image_dataset_from_directory(
    DATASET_PATH,
    validation_split=0.2,
    subset="training",
    seed=SEED,
    image_size=IMAGE_SIZE,
    batch_size=BATCH_SIZE
)

# Load validation dataset
validation_dataset = tf.keras.utils.image_dataset_from_directory(
    DATASET_PATH,
    validation_split=0.2,
    subset="validation",
    seed=SEED,
    image_size=IMAGE_SIZE,
    batch_size=BATCH_SIZE
)

# Get disease category names
class_names = train_dataset.class_names
num_classes = len(class_names)

print("\nTotal disease categories:", num_classes)

# Normalize images
normalization_layer = layers.Rescaling(1.0 / 255)

train_dataset = train_dataset.map(
    lambda x, y: (normalization_layer(x), y)
).prefetch(tf.data.AUTOTUNE)

validation_dataset = validation_dataset.map(
    lambda x, y: (normalization_layer(x), y)
).prefetch(tf.data.AUTOTUNE)

# Build CNN model
model = models.Sequential([
    layers.Input(shape=(128, 128, 3)),

    layers.Conv2D(32, (3, 3), activation="relu"),
    layers.MaxPooling2D((2, 2)),

    layers.Conv2D(64, (3, 3), activation="relu"),
    layers.MaxPooling2D((2, 2)),

    layers.Conv2D(128, (3, 3), activation="relu"),
    layers.MaxPooling2D((2, 2)),

    layers.Flatten(),
    layers.Dense(128, activation="relu"),
    layers.Dropout(0.5),

    layers.Dense(num_classes, activation="softmax")
])

# Compile model
model.compile(
    optimizer="adam",
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
)

print("\nCNN model created successfully!")
model.summary()

# Automatic training recovery
backup_callback = BackupAndRestore(
    backup_dir="training_backup",
    save_freq="epoch",
    delete_checkpoint=True
)

# Save model after every completed epoch
checkpoint_callback = ModelCheckpoint(
    filepath="plant_disease_checkpoint.keras",
    save_freq="epoch",
    save_best_only=False
)

# Train CNN model
print("\nStarting CNN model training...")

history = model.fit(
    train_dataset,
    validation_data=validation_dataset,
    epochs=10,
    callbacks=[
        backup_callback,
        checkpoint_callback
    ]
)

# Save final trained model
model.save("plant_disease_model.keras")

# Save disease category names
with open("class_names.txt", "w") as file:
    for name in class_names:
        file.write(name + "\n")

print("\nModel training completed successfully!")
print("Model saved as plant_disease_model.keras")
