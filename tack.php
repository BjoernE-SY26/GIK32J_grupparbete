
<!DOCTYPE html>
<html lang="sv">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tack</title>
    <link rel="stylesheet" href="CSS/style.css">
</head>

<body>

    <h1>Tack för ditt meddelande!</h1>

    <p>Namn: <?php echo htmlspecialchars($name); ?></p>
    <p>Telefon: <?php echo htmlspecialchars($telefon); ?></p>
    <p>E-post: <?php echo htmlspecialchars($email); ?></p>

    <p>Programmeringsspråk:</p>
    <ul>
        <?php foreach ($languages as $language): ?>
            <li><?php echo htmlspecialchars($language); ?></li>
        <?php endforeach; ?>
    </ul>

    <p>Ämnesområde: <?php echo htmlspecialchars($subject); ?></p>
    <p>Information: <?php echo htmlspecialchars($info); ?></p>
    <p>Kontaktmetod: <?php echo htmlspecialchars($contactMethod); ?></p>

    <a href="index.html">Tillbaka till startsidan</a>

</body>
</html>
