import csv

def load_courses_from_csv(file_path):
    courses = []
    with open(file_path, mode='r', encoding='utf-8') as f:
        reader = csv.DictReader(f)  # CSV එකේ header තියෙනවා කියලා assume කරලා
        for row in reader:
            title = row.get('title', '')
            description = row.get('description', '')
            course_info = f"{title}: {description}"
            courses.append(course_info)
    return courses

if __name__ == "__main__":
    courses = load_courses_from_csv(r'D:\smartpath\course_backend\data.csv')
    for c in courses:
        print(c)
