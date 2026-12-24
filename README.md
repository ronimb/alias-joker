# ג'וקר אליאס

דף לטלפון ששולף קלף ג'וקר אקראי למשחק אליאס. לוחצים על החפיסה, הקלפים מתערבבים, וקלף אחד מתהפך.

הכול נמצא בקובץ אחד, `index.html`, בלי התקנה ובלי שלב בנייה. אפשר לפתוח אותו ישירות בדפדפן.

## הוספה או שינוי של ג'וקרים

אפשר להוסיף קלפים מתוך הדף, דרך "כל הג'וקרים והוספה". הם נשמרים רק בדפדפן של אותו מכשיר.

כדי שקלף יופיע אצל כולם, מוסיפים אותו לקובץ. הרשימה נמצאת ב-`index.html`, במערך `JOKERS`. כל שורה היא קלף. הוסיפו קלפים חדשים בסוף הרשימה, ושימו פסיק בין שורה לשורה. מירכאות בתוך הטקסט כותבים כך: `\"`.

## העלאה ל-GitHub Pages

1. צרו ב-GitHub מאגר חדש וריק בשם `alias-joker`.
2. הריצו בתיקיית הפרויקט, עם שם המשתמש שלכם במקום `USERNAME`:

   ```
   git init -b main
   git add .
   git commit -m "Alias joker page"
   git remote add origin https://github.com/USERNAME/alias-joker.git
   git push -u origin main
   ```

3. במאגר: Settings ← Pages ← Deploy from a branch, ובחרו `main` ו-`/ (root)`.

הדף יופיע בכתובת `https://USERNAME.github.io/alias-joker/`.
