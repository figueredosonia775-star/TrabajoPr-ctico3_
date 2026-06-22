<?php
$host = "localhost";
$user = "root";
$pass = "";
$db   = "edumetris_bd";

$conexion = mysqli_connect($host, $user, $pass, $db);

if (!$conexion) {
    die("Error de conexión: " . mysqli_connect_error());
}
// Configuración para que reconozca tildes de la base de datos
mysqli_set_charset($conexion, "utf8");
?>

<?php
include 'db.php';
$query = "SELECT id_rol, nombre FROM roles";
$resultado = mysqli_query($conexion, $query);
$roles_html = "";
while($row = mysqli_fetch_assoc($resultado)) {
    $roles_html .= "<option value='".$row['id_rol']."'>".$row['nombre']."</option>";
}
?>