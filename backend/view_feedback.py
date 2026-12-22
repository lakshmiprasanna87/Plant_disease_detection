
import sqlite3

connection = sqlite3.connect("feedback.db")
cursor = connection.cursor()

cursor.execute("SELECT * FROM feedback")
rows = cursor.fetchall()

print("\n===== PLANT CARE AI USER FEEDBACK =====")

if rows:
    for row in rows:
        print("Feedback ID:", row[0])
        print("Rating:", row[1], "/ 5")
        print("Comment:", row[2])
        print("Date:", row[3])
        print("--------------------------------")
else:
    print("No feedback records found.")

connection.close()
