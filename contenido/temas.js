// TEMAS: doctrina, preguntas, mandamientos y vida cristiana. Las señales son las mismas que en lecciones.js:
//   @ cita bíblica (la app pone sola el texto)   # subtítulo   - punto de una lista   ? pregunta para pensar
// EJES: en qué punto empieza cada una de las cuatro partes de los 18 puntos.
// Cada tema es: [grupo, título, frase corta, texto]. Los grupos están en GRUPOS.
const GRUPOS = {
puntos: ['Los 18 puntos doctrinales', 'Qué creemos, por qué lo creemos y dónde está en la Biblia. El orden es el de la Iglesia Apostólica de la Fe en Cristo Jesús.'],
doctrina: ['Más sobre nuestra fe', 'Temas que ayudan a entender los 18 puntos.'],
apostoles: ['La doctrina de los apóstoles', 'Qué enseñó cada apóstol sobre el único Dios, el nombre de Jesús y la salvación.'],
estudios: ['Estudios bíblicos', 'Temas y personajes de la Biblia, paso a paso.'],
preguntas: ['Preguntas y respuestas', 'Lo que más nos preguntan, y cómo contestar con la Biblia y con respeto.'],
mandamientos: ['Los mandamientos', 'Los diez mandamientos, uno por uno, y cómo los explicó Jesús.'],
vida: ['Vida cristiana', 'Noviazgo, matrimonio, familia, dinero y otros temas de todos los días.']
};
const EJES = { 0: 'Unicidad divina', 4: 'De la institución', 8: 'Vida de la Iglesia', 15: 'Lo que ha de venir' };
const TEMAS = [
['puntos', '1. Dios', 'Un solo Dios, único e indivisible', `
# Qué creemos
Hay un solo Dios, eterno y sin divisiones. Se ha dado a conocer como Padre al crear, en el Hijo al salvarnos y como Espíritu Santo al vivir en los creyentes. No son tres personas: es el mismo Dios, y su nombre es Jesús.
# Por qué lo creemos
Porque Dios mismo lo dijo, Jesús lo repitió como el primer mandamiento y los apóstoles lo enseñaron.
# Base bíblica
@Deuteronomio 6:4
@Isaías 43:11
@Isaías 44:6
@Marcos 12:29
@1 Corintios 8:5-6
@2 Corintios 3:17
# Para explicarlo
El Dios que creó en Génesis 1:1 es el mismo que se hizo carne en Juan 1:14.
@Génesis 1:1
@Juan 1:14
?¿Cómo explicarías en una frase que Dios es uno solo?`],
['puntos', '2. Jesucristo', 'Dios manifestado en carne', `
# Qué creemos
Jesús nació de la virgen María por obra del Espíritu Santo. Es verdadero hombre y verdadero Dios: Jehová mismo, que vino a salvarnos.
# Por qué lo creemos
Porque Isaías anunció que el niño sería llamado Dios fuerte y Padre eterno, y porque en Jesús habita toda la plenitud de Dios.
# Base bíblica
@Isaías 9:6
@Lucas 1:35
@1 Timoteo 3:16
@Romanos 9:5
@1 Juan 5:20
@Hebreos 13:8
# Más sobre este punto
Jesús es verdadero Dios y verdadero hombre. Si olvidamos una de las dos cosas, muchos textos parecen contradecirse.
# Como hombre
Nació, creció, tuvo hambre, se cansó, oró y murió.
@Lucas 2:52
@Juan 4:6
@Filipenses 2:8
# Como Dios
Creó todas las cosas, perdonó pecados y recibió adoración.
@Colosenses 1:16-17
@Marcos 2:5-7
@Juan 20:28
@Colosenses 2:9
# Resucitó
Su tumba quedó vacía al tercer día. Esa es nuestra esperanza.
@Apocalipsis 1:17-18
?Cuando lees los Evangelios, ¿qué te asombra más: que Jesús sea Dios o que se haya hecho hombre?`],
['puntos', '3. El Espíritu Santo', 'Dios viviendo en el creyente', `
# Qué creemos
El Espíritu Santo es Dios mismo, no una fuerza ni otra persona. Transforma al creyente, le da poder para testificar y forma su carácter. La señal al recibirlo es hablar en nuevas lenguas.
# Por qué lo creemos
Porque los profetas lo prometieron, Jesús lo confirmó y así pasó en el libro de los Hechos.
# Base bíblica
@Ezequiel 36:26-27
@Juan 7:37-39
@Juan 14:16-18
# Más sobre este punto
Juan bautizaba con agua, pero anunció que Jesús bautizaría con Espíritu Santo. La promesa se cumplió en Pentecostés y sigue abierta.
@Mateo 3:11
@Joel 2:28
@Hechos 2:38-39
# La señal
En Hechos, los creyentes hablaron en lenguas al recibirlo. Creemos que esa señal sigue vigente.
@Hechos 2:4
@Hechos 10:44-46
@Hechos 19:6
# El propósito
No es para presumir. Es poder para testificar y vida nueva para dar fruto.
@Hechos 1:8
@Gálatas 5:22-23
?¿Buscas el Espíritu Santo o solo la emoción de un culto?`],
['puntos', '4. La resurrección de Jesucristo', 'Vive para siempre', `
# Qué creemos
Jesús murió de verdad y resucitó de verdad, con su cuerpo, al tercer día.
# Por qué lo creemos
Porque la tumba quedó vacía y muchos lo vieron vivo. Pablo dice que lo vieron más de quinientos hermanos juntos. Si Cristo no hubiera resucitado, nuestra fe no serviría de nada.
# Base bíblica
@Mateo 28:5-6
@Lucas 24:39
@1 Corintios 15:3-6
@1 Corintios 15:17
@Romanos 4:25
# Demuestra quién es
Jesús dijo que él mismo levantaría su cuerpo. Eso solo lo puede hacer Dios.
@Juan 2:19-21
@Juan 10:17-18
@Apocalipsis 1:17-18
?¿Qué cambia hoy en tu vida porque Jesús vive?`],
['puntos', '5. La Iglesia', 'Un solo cuerpo, comprado por Cristo', `
# Qué creemos
La Iglesia es una sola y es para todos los pueblos. La forman quienes han creído, se han bautizado, han recibido el Espíritu Santo o lo buscan, y viven apartados del pecado. No es el edificio.
# Por qué lo creemos
Porque Jesús dijo "mi iglesia", y Pablo la compara con un cuerpo que tiene muchos miembros y una sola cabeza.
# Base bíblica
@Mateo 16:18
@Efesios 2:20
@1 Corintios 12:12-13
@Efesios 4:4-6
@Colosenses 1:18
# Para todas las naciones
@Apocalipsis 7:9
# Lo que nos toca
Congregarnos, amarnos y servir.
@Hebreos 10:24-25
?¿Qué parte del cuerpo te toca ser?`],
['puntos', '6. La Iglesia y el Estado', 'Respeto, sin mezclarlos', `
# Qué creemos
La Iglesia y el gobierno deben estar separados. Obedecemos las leyes y oramos por las autoridades, mientras no nos obliguen a ir contra lo que Dios manda.
# Por qué lo creemos
Porque Jesús distinguió lo que es de César y lo que es de Dios.
# Base bíblica
@Tito 3:1
@1 Pedro 2:13-14
# Más sobre este punto
El cristiano cumple la ley, paga lo que debe y ora por quienes gobiernan, sean del partido que sean.
@Romanos 13:1
@Romanos 13:7
@1 Timoteo 2:1-2
# Hay un límite
Si una orden obliga a desobedecer a Dios, obedecemos a Dios, sin violencia.
@Hechos 5:29
@Marcos 12:17
?¿Oras por las autoridades o solo te quejas de ellas?`],
['puntos', '7. El servicio militar', 'Cumplir la ley y amar la paz', `
# Qué dice este punto
La enseñanza tradicional pide respetar la ley del país y, cuando se pueda, servir en tareas que no sean de combate, como atender heridos. En el documento actual de la Iglesia Apostólica de la Fe en Cristo Jesús este punto aparece como derogado. Pregunta al pastor cómo se aplica hoy.
# Por qué se enseñó así
Por dos razones que van juntas: el cristiano obedece a la autoridad, y también valora la vida y busca la paz.
# Base bíblica
@Romanos 13:1
@Éxodo 20:13
@Mateo 5:9
@Romanos 12:18
# Hubo soldados creyentes
Juan el Bautista no les pidió dejar su trabajo, sino ser justos. Cornelio era centurión cuando recibió el Espíritu Santo.
@Lucas 3:14
@Hechos 10:1-2
?¿Cómo puedes servir a tu país y ser una persona de paz?`],
['puntos', '8. El sistema económico', 'Diezmos y ofrendas', `
# Qué creemos
La obra de Dios se sostiene con los diezmos y las ofrendas de todos, ministros y hermanos por igual.
# Por qué lo creemos
Porque es la manera que vemos en la Biblia, desde los patriarcas hasta la primera iglesia.
# Base bíblica
@1 Corintios 16:1-2
@Lucas 6:38
@1 Timoteo 5:17-18
# Más sobre este punto
Abraham y Jacob dieron el diezmo antes de que existiera la ley de Moisés. Jesús lo mencionó, y aclaró que no sustituye a la justicia y la misericordia.
@Génesis 14:20
@Génesis 28:22
@Mateo 23:23
# Para qué sirve
Para sostener la obra, a quienes trabajan en ella y a los necesitados.
@Malaquías 3:10
@1 Corintios 9:13-14
@Hechos 11:29
# Cómo se da
@2 Corintios 9:7
Nadie compra con dinero una bendición, un milagro ni el perdón. Quien no tiene, no vale menos.
@Lucas 21:2-4
?¿Das con gusto o con enojo?`],
['puntos', '9. El cuerpo ministerial', 'Llamados por Dios para servir', `
# Qué creemos
Dios llama a los ministros, y la Iglesia los examina y los aparta para servir. Hay diáconos, pastores y obispos, con un orden para cuidar a todos.
# Por qué lo creemos
Porque los apóstoles establecieron ancianos y diáconos, y dejaron por escrito qué se les debe pedir.
# Base bíblica
@Hechos 6:3
@Tito 1:5-9
@1 Timoteo 3:8-10
@Hechos 20:28
# Más sobre este punto
La iglesia es el pueblo que Cristo compró. Él es la cabeza, y cada miembro hace falta.
@Mateo 16:18
@1 Corintios 12:12-13
# Los ministros
Dios llama a pastores y maestros para preparar a los hermanos, no para enseñorearse de ellos.
@Efesios 4:11-12
@1 Pedro 5:2-3
# Lo que se pide de un pastor
@1 Timoteo 3:1-5
# Lo que nos toca a nosotros
Orar por ellos, respetarlos y congregarnos. Respetar no es callar un abuso: si alguien lastima a otro, se dice y se busca ayuda, también de las autoridades.
@Hebreos 13:17
@Efesios 5:11
?¿Cómo puedes ayudar a tu pastor esta semana?`],
['puntos', '10. El bautismo', 'En agua y en el nombre de Jesucristo', `
# Qué creemos
Se bautiza por inmersión, en el nombre de Jesucristo y por un ministro, a quien cree y se arrepiente. Es necesario para la salvación.
# Por qué lo creemos
Porque Jesús lo mandó, y así lo obedecieron los apóstoles.
# Base bíblica
@Marcos 16:16
@1 Pedro 3:21
# Más sobre este punto
Jesús mandó bautizar, y los apóstoles lo hicieron de inmediato con quienes creían.
@Mateo 28:19
@Hechos 2:41
# Para qué es
Para perdón de los pecados y para ser sepultados con Cristo.
@Hechos 22:16
@Romanos 6:3-4
# Cómo se hace
Sumergiendo el cuerpo en agua, porque representa una sepultura.
@Colosenses 2:12
# En qué nombre
En el nombre del Señor Jesucristo, como lo hicieron los apóstoles en cada caso donde Hechos dice el nombre.
@Hechos 2:38
@Hechos 8:16
@Hechos 10:48
@Hechos 19:5
Las respuestas a las dudas más comunes están en Preguntas y respuestas.
?¿Qué te detiene si todavía no te has bautizado?`],
['puntos', '11. La comunión', 'Santa Cena y lavatorio de pies', `
# Qué creemos
En la Cena del Señor usamos pan sin levadura y fruto de la vid sin fermentar. Recuerdan su cuerpo y su sangre. Participan los miembros fieles. También lavamos los pies, como señal de humildad.
# Por qué lo creemos
Porque el Señor lo instituyó la noche en que fue entregado, y pidió hacerlo en memoria de él.
# Base bíblica
@Mateo 26:26-29
@Lucas 22:19-20
@1 Corintios 10:16-17
@1 Timoteo 5:10
# Más sobre este punto
En la Santa Cena recordamos la muerte del Señor y anunciamos que viene otra vez.
@1 Corintios 11:23-26
# Cómo prepararse
Pablo pide examinarse antes de participar. No se trata de sentirse perfecto, sino de arreglar cuentas con Dios y con el hermano.
@1 Corintios 11:27-28
@Mateo 5:23-24
# El lavatorio
Jesús, siendo el Señor, lavó los pies de sus discípulos y nos pidió hacer lo mismo.
@Juan 13:12-15
?¿Hay alguien con quien debas reconciliarte antes de participar?`],
['puntos', '12. El matrimonio', 'Un pacto para toda la vida', `
# Qué creemos
El matrimonio es sagrado: la unión de un hombre y una mujer, hecha para durar toda la vida. El creyente debe casarse con alguien de su misma fe.
# Por qué lo creemos
Porque Dios lo estableció desde el principio y Jesús lo confirmó. Pablo lo compara con el amor de Cristo por la iglesia.
# Base bíblica
@Génesis 2:21-24
@Mateo 19:4-6
@Hebreos 13:4
@1 Corintios 7:39
@2 Corintios 6:14
@Efesios 5:25
# Si hay violencia
Este punto nunca obliga a nadie a quedarse donde lo golpean. Ponte a salvo y pide ayuda; en una emergencia, llama al 911.
@Colosenses 3:19
# Si tu cónyuge no comparte la fe
Pablo no manda dejarlo por esa razón.
@1 Corintios 7:12-14
?¿Cómo cuidas hoy tu matrimonio, o cómo te preparas para él?`],
['puntos', '13. La sanidad divina', 'Dios sana hoy', `
# Qué creemos
Dios puede sanar cuando oramos con fe en el nombre de Jesús. Los ministros ungen con aceite a los enfermos. No criticamos a quien va al médico: atenderse y vacunarse también es cuidar la vida.
# Por qué lo creemos
Porque Isaías lo anunció, Jesús sanó enfermos y mandó a sus discípulos a hacerlo.
# Base bíblica
@Isaías 53:4
@Lucas 9:1-2
# Más sobre este punto
Creemos que Dios sana hoy. Los ministros ungen con aceite y oran en el nombre del Señor.
@Santiago 5:14-15
@Marcos 16:18
@Salmo 103:2-3
# También se va al médico
Atenderse no es falta de fe. No dejes una medicina ni un tratamiento sin hablarlo con tu doctor.
@Mateo 9:12
@Colosenses 4:14
# Si la sanidad no llega
Pablo oró tres veces por su aguijón, y Dios le respondió con gracia. A un enfermo nunca se le culpa de su enfermedad.
@2 Corintios 12:8-9
@Juan 9:2-3
?¿Por quién puedes orar y a quién puedes acompañar?`],
['puntos', '14. La santidad', 'Apartados del pecado, consagrados a Dios', `
# Qué creemos
El creyente se aparta del pecado y se entrega a Dios, en cuerpo y espíritu. Se evitan los extremos y las reglas inventadas para aparentar.
# Por qué lo creemos
Porque Dios es santo y pide que su pueblo se parezca a él.
# Base bíblica
@1 Tesalonicenses 4:3-4
@Gálatas 5:16-17
@2 Timoteo 2:21
# Más sobre este punto
Dios es santo y nos llama a parecernos a él, por dentro y por fuera.
@Levítico 19:2
@1 Pedro 1:15-16
@Hebreos 12:14
# Empieza por dentro
Lo de afuera sin un corazón cambiado es apariencia.
@Mateo 23:27-28
@2 Corintios 7:1
# Se nota por fuera
En el trato, la honradez, las palabras, lo que vemos y la manera de vestir.
@Colosenses 3:12-14
@1 Timoteo 2:9-10
# Sin extremos
Pablo advierte contra reglas humanas que parecen piadosas pero no cambian el corazón.
@Colosenses 2:20-23
?¿Qué te pide Dios cambiar por dentro?`],
['puntos', '15. El pecado de muerte', 'Una advertencia para perseverar', `
# Qué creemos
Hay un pecado que lleva a perder la salvación: rechazar a Dios de manera consciente y definitiva. Por eso no enseñamos "una vez salvo, siempre salvo".
# Por qué lo creemos
Porque Jesús habló de la blasfemia contra el Espíritu Santo, y Juan y Hebreos advierten al que conoce la verdad y la desprecia.
# Base bíblica
@Mateo 12:31-32
@1 Juan 5:16-17
@Hebreos 10:26-27
@1 Corintios 9:26-27
@Romanos 6:23
# Si te preocupa haberlo cometido
Que te duela y quieras volver a Dios es buena señal: quien lo rechazó del todo no lo busca. Pedro negó al Señor y fue restaurado. Dios recibe a quien se arrepiente. Habla con el pastor y no cargues solo con esa angustia.
@Juan 6:37
@1 Juan 1:9
?¿Hay algo que estés dejando crecer y que debas confesar hoy?`],
['puntos', '16. La resurrección de justos e injustos', 'Todos resucitarán', `
# Qué creemos
Todos los muertos resucitarán. Los que murieron en Cristo recibirán un cuerpo glorificado para vida eterna. Los demás resucitarán para el juicio.
# Por qué lo creemos
Porque Daniel lo anunció, Jesús lo afirmó y Pablo lo explicó. La resurrección de Cristo es la garantía de la nuestra.
# Base bíblica
@Job 19:25-27
@Daniel 12:2
@Juan 5:28-29
@Hechos 24:15
@1 Corintios 15:20-22
@1 Corintios 15:42-44
# Un consuelo
La muerte no es el final para quien está en Cristo.
@1 Tesalonicenses 4:13-14
?¿A quién esperas volver a ver?`],
['puntos', '17. El recogimiento de la Iglesia y el milenio', 'Cristo viene por los suyos y reinará', `
# Qué creemos
Cristo vendrá por su Iglesia y la llevará con él. Después de la gran tribulación volverá a reinar mil años en la tierra, y su Iglesia con él.
# Por qué lo creemos
Porque Jesús prometió volver, Pablo describió cómo nos reuniremos con él y Apocalipsis habla de los mil años.
# Base bíblica: el recogimiento
@Juan 14:3
@1 Tesalonicenses 4:16-17
@1 Corintios 15:51-52
@Filipenses 3:20-21
# Base bíblica: el reino
@Apocalipsis 20:4
@Miqueas 4:3
@Zacarías 14:9
@Isaías 65:25
# Sin poner fechas
Nadie sabe el día. Desconfía de quien lo anuncie.
@Mateo 24:36
@Tito 2:12-13
?Si el Señor viniera hoy, ¿qué te gustaría tener en orden?`],
['puntos', '18. El juicio final', 'El gran trono blanco', `
# Qué creemos
Al terminar los mil años, los que murieron sin Cristo serán juzgados delante del gran trono blanco. La Iglesia no será condenada en ese juicio. Después Dios renovará los cielos y la tierra.
# Por qué lo creemos
Porque Dios es justo, y ninguna maldad ni ninguna injusticia quedará olvidada.
# Base bíblica
@Daniel 7:9-10
@Apocalipsis 20:11-12
@Apocalipsis 20:15
@Romanos 2:16
@1 Corintios 6:2-3
@Romanos 8:1
# Lo que viene después
@2 Pedro 3:13
@Apocalipsis 21:3-4
# Para hoy
Dios no quiere que nadie se pierda. Todavía hay tiempo de volverse a él.
@2 Pedro 3:9
?¿Con quién quieres compartir esta esperanza?`],
['doctrina', 'Por qué somos apostólicos', 'Seguimos lo que enseñaron los apóstoles', `
Nos llamamos apostólicos porque queremos creer y practicar lo mismo que los apóstoles de Jesús. No es por ser mejores que otros, sino por el fundamento que escogimos.
@Efesios 2:20
@Hechos 2:42
# ¿Qué enseñaron ellos?
El día de Pentecostés la gente preguntó qué tenía que hacer. Pedro contestó con tres cosas: arrepentirse, bautizarse en el nombre de Jesucristo y recibir el Espíritu Santo.
@Hechos 2:37-38
# ¿Por qué no cambiarlo?
Pablo pidió guardar el evangelio tal como se recibió. Por eso comparamos toda enseñanza con la Biblia, también la nuestra.
@Gálatas 1:8
@Judas 1:3
@Hechos 17:11
?¿Qué parte de Hechos 2:38 ya viviste y cuál te falta?`],
['doctrina', 'La Biblia', 'Nuestra regla de fe y de conducta', `
Creemos que la Biblia es la Palabra de Dios. Hombres la escribieron, pero el Espíritu Santo los guió. Por eso tiene la última palabra sobre lo que creemos y cómo vivimos.
@2 Timoteo 3:16-17
@2 Pedro 1:21
# No pasa de moda
@Isaías 40:8
# Cómo leerla bien
- Lee el versículo completo y también lo que viene antes y después.
- Pregúntate quién habla, a quién y por qué.
- Compara un texto con otros que hablen de lo mismo.
- Ponla en práctica, no solo la aprendas.
@Santiago 1:22
?¿Has usado alguna vez un versículo sin leer lo que lo rodea?`],
['doctrina', 'Por qué creemos en un solo Dios', 'La base de todo lo demás', `
Creemos en un solo Dios, único e indivisible. No creemos en tres dioses ni en tres personas divinas. Es lo primero que Israel aprendía de memoria, y Jesús lo repitió como el principal mandamiento.
@Deuteronomio 6:4
@Marcos 12:29
# Dios mismo dice que no hay otro
@Isaías 43:10-11
@Isaías 44:6
@Isaías 45:5
# Los apóstoles enseñaron lo mismo
@1 Corintios 8:6
@1 Timoteo 2:5
@Santiago 2:19
# ¿Y Jesús?
No es un segundo Dios. Es el mismo Dios que se hizo hombre para salvarnos.
@1 Timoteo 3:16
@2 Corintios 5:19
?¿Qué cambia en tu adoración al saber que hay un solo Dios?`],
['doctrina', 'Padre, Hijo y Espíritu Santo', 'Un solo Dios que se dio a conocer', `
La Biblia habla del Padre, del Hijo y del Espíritu Santo, y nosotros lo creemos. Entendemos que no son tres personas, sino el único Dios que se ha manifestado así.
# Padre
Es Dios como creador y origen de todo.
@Malaquías 2:10
# Hijo
Es Dios manifestado en carne. "Hijo" habla de aquel hombre que nació de María por obra del Espíritu Santo.
@Lucas 1:35
@Gálatas 4:4
# Espíritu Santo
Es Dios mismo obrando y viviendo en los creyentes.
@Juan 4:24
@2 Corintios 3:17
# Un texto que los junta
Isaías anunció a un niño que sería llamado Dios fuerte y Padre eterno.
@Isaías 9:6
Ese niño es Jesús. Por eso no buscamos a tres en el cielo: el que nos creó, el que nos salvó y el que vive en nosotros es uno solo.
?¿Cómo se lo explicarías a un niño?`],
['doctrina', 'El nombre de Jesús', 'El nombre sobre todo nombre', `
"Jesús" quiere decir "Jehová salva". No es un nombre cualquiera: anuncia quién es y a qué vino.
@Mateo 1:21
# Vino en el nombre del Padre
@Juan 5:43
@Juan 17:6
# En ese nombre hay salvación
@Hechos 4:12
@Filipenses 2:9-11
# Todo lo hacemos en su nombre
Oramos, predicamos, ungimos a los enfermos y bautizamos en el nombre de Jesucristo.
@Juan 14:13
@Colosenses 3:17
# Con reverencia
El nombre no es una palabra mágica. En Éfeso unos hombres quisieron usarlo sin conocer al Señor, y les fue mal.
@Hechos 19:13-15
?¿Usas el nombre de Jesús con reverencia o por costumbre?`],
['doctrina', 'La salvación', 'Por gracia, por la fe y con una vida nueva', `
Nadie se gana la salvación. Es un regalo que Cristo pagó en la cruz y que recibimos por la fe.
@Efesios 2:8-10
# La fe obedece
Quien de verdad cree, se arrepiente, se bautiza y busca el Espíritu Santo. No son méritos para comprar el cielo: son la respuesta de la fe.
@Marcos 16:16
@Hechos 2:38
@Juan 3:5
# Hay que perseverar
Creemos que una persona puede apartarse de Dios. Por eso la Biblia nos llama a mantenernos firmes, sin vivir con terror: el Señor cuida a los suyos y recibe al que vuelve.
@Mateo 24:13
@Hebreos 10:26-27
@1 Juan 1:9
?¿Confías en lo que tú haces o en lo que Cristo hizo?`],
['doctrina', 'Los dones del Espíritu', 'Regalos para servir', `
El Espíritu Santo reparte dones como él quiere. Son para edificar a la iglesia, no para hacer famoso a nadie.
@1 Corintios 12:7-11
@Romanos 12:6-8
# Con orden y con amor
Pablo pone el amor por encima de cualquier don, y pide que todo se haga con orden.
@1 Corintios 13:1-2
@1 Corintios 14:40
# Hay que examinar
No todo lo que se dice en nombre de Dios viene de Dios. Se compara con la Biblia.
@1 Tesalonicenses 5:19-21
@1 Juan 4:1
?¿Qué te dio Dios que pueda servir a los demás?`],
['doctrina', 'La venida de Cristo y el juicio', 'Lo que esperamos', `
Jesús volverá por su iglesia. Los muertos en Cristo resucitarán, y los que vivan serán transformados.
@1 Tesalonicenses 4:16-17
@1 Corintios 15:51-52
# El reino y el juicio
Creemos que Cristo reinará y que habrá resurrección y juicio para todos.
@Apocalipsis 20:6
@Juan 5:28-29
@Apocalipsis 20:12
# Lo nuevo
@Apocalipsis 21:1-4
# Sin poner fechas
@Mateo 24:36
@Mateo 24:42
?¿Vives preparado o con miedo?`],
['preguntas', '¿Por qué no bautizan "en el nombre del Padre, y del Hijo, y del Espíritu Santo"?', 'Mateo 28:19 y Hechos 2:38', `
Porque creemos que los apóstoles entendieron bien a Jesús, y ellos bautizaron en el nombre de Jesucristo. No quitamos Mateo 28:19 de la Biblia: lo creemos y queremos cumplirlo.
@Mateo 28:19
# Dice "nombre", no "nombres"
Padre, Hijo y Espíritu Santo dicen quién es Dios para nosotros, pero no son nombres propios. Un hombre es padre, hijo y esposo, y firma con su nombre. Jesús mandó bautizar en el nombre, y ese nombre es Jesús.
@Mateo 1:21
@Juan 5:43
@Juan 14:26
# Pedro estaba ahí
Pedro oyó el mandato. Unos días después, lleno del Espíritu Santo y junto a los otros apóstoles, dijo cómo cumplirlo:
@Hechos 2:38
# Así lo hicieron siempre
En Samaria, en casa de Cornelio y en Éfeso.
@Hechos 8:16
@Hechos 10:48
@Hechos 19:5
# El que murió por nosotros
Pablo relaciona el nombre del bautismo con quien fue crucificado.
@1 Corintios 1:13
@Romanos 6:3
# Para contestar con respeto
No hace falta discutir ni ofender. Puedes decir: "Yo creo Mateo 28:19. Te invito a leer cómo lo obedecieron los apóstoles en Hechos".`],
['preguntas', '¿Pedro desobedeció a Jesús?', 'Lo que mandó uno y lo que hizo el otro', `
No. Mateo escribió el mandato y Hechos cuenta cómo se cumplió. Los dos textos son verdad y van juntos.
@Mateo 28:19
@Hechos 2:38
Lucas también conservó las palabras de Jesús, y ahí dice que el perdón se predicaría en su nombre:
@Lucas 24:47
Pedro habló de pie con los once. Si se hubiera equivocado en algo tan importante, alguno lo habría corregido.
@Hechos 2:14`],
['preguntas', '¿"En el nombre de Jesús" significa solo "con su autoridad"?', 'Una objeción frecuente', `
Sí significa con su autoridad, y también creemos que el nombre se invoca. Las dos cosas van juntas.
A Pablo le dijeron que se bautizara invocando el nombre del Señor:
@Hechos 22:16
Santiago habla del buen nombre que fue invocado sobre los creyentes:
@Santiago 2:7
Cuando Pedro sanó al cojo, tenía la autoridad de Jesús y también dijo su nombre:
@Hechos 3:6
La autoridad está en el nombre. Por eso, al bautizar, el nombre de Jesucristo se dice.`],
['preguntas', 'Ya me bautizaron con otras palabras. ¿Tengo que bautizarme otra vez?', 'El caso de Éfeso', `
En nuestra iglesia enseñamos que sí, en el nombre de Jesucristo. Nos basamos en lo que pasó en Éfeso: ya tenían un bautismo sincero, el de Juan, y al entender más fueron bautizados en el nombre del Señor Jesús.
@Hechos 19:3-5
No es despreciar lo que Dios ha hecho en tu vida. Cornelio ya había recibido el Espíritu Santo, y aun así Pedro mandó bautizarlo.
@Hechos 10:47-48
Nadie debe obligarte. Lee los textos, ora y platícalo con el pastor.`],
['preguntas', 'Si Jesús es Dios, ¿a quién le oraba?', 'La oración de Jesús', `
Jesús oraba como verdadero hombre. Al hacerse carne vivió como nosotros: necesitó comer, dormir y también orar.
@Hebreos 5:7
@Juan 1:14
No era un Dios orando a otro Dios. Era el Hijo, el hombre Cristo Jesús, orando al Padre, y a la vez el Padre estaba en él.
@1 Timoteo 2:5
@Juan 14:10
Además nos dejó ejemplo. Si él oraba, nosotros mucho más.
@Marcos 1:35
Es el misterio de la piedad: Dios manifestado en carne.
@1 Timoteo 3:16`],
['preguntas', '¿Qué pasó en el bautismo de Jesús?', 'La voz, la paloma y Jesús', `
@Mateo 3:16-17
Vemos a Jesús en el agua, una señal en forma de paloma y una voz del cielo. Es el único Dios obrando a la vez: habitaba en Cristo y, como está en todas partes, también hizo oír su voz y dio la señal.
@Jeremías 23:24
La paloma fue una señal para que Juan reconociera al Mesías:
@Juan 1:32-33
Los judíos que estaban ahí creían en un solo Dios, y ninguno salió hablando de tres. Una voz y una señal no son otras personas.
@Deuteronomio 6:4`],
['preguntas', '¿Por qué dice "Hagamos al hombre"?', 'Génesis 1:26', `
@Génesis 1:26
Dios no hablaba con otro Dios ni con otra persona divina. El plural se entiende como Dios hablando delante de sus ángeles, que ya existían, o como un modo de hablar con majestad.
El versículo que sigue lo aclara, porque el que crea es uno solo:
@Génesis 1:27
Los ángeles no crearon nada. Dios dice por medio de Isaías que lo hizo él solo:
@Isaías 44:24`],
['preguntas', 'Si hay un solo Dios, ¿por qué Jesús está a la diestra?', 'La mano derecha de Dios', `
En la Biblia, la diestra es una manera de hablar del poder y del honor. Dios es Espíritu; no tiene una mano derecha como la nuestra.
@Éxodo 15:6
@Juan 4:24
Decir que Jesús está a la diestra es decir que tiene toda la autoridad.
@Mateo 28:18
@Hechos 2:33
Cuando Juan vio el cielo, vio un solo trono.
@Apocalipsis 4:2
@Apocalipsis 22:3`],
['preguntas', 'El ladrón en la cruz no se bautizó. ¿Por qué nosotros sí?', 'Lucas 23', `
@Lucas 23:42-43
Jesús tiene poder para salvar a quien él quiera, y aquel hombre no podía bajar de la cruz. Tampoco había dado todavía el mandato de bautizar a todas las naciones: lo dio después de resucitar.
@Marcos 16:15-16
El ladrón nos enseña que nunca es tarde para volverse a Dios. No es permiso para dejar de obedecer cuando sí podemos. No nos toca juzgar a quien murió sin poder bautizarse: el juicio es de Dios.
@Hebreos 5:9
@Génesis 18:25`],
['preguntas', '¿Por qué no bautizan bebés?', 'Creer viene primero', `
Porque en la Biblia el bautismo va después de creer y arrepentirse, y un bebé todavía no puede hacerlo.
@Marcos 16:16
@Hechos 8:12
@Hechos 8:36-37
A los niños los presentamos al Señor y oramos por ellos, como hicieron con Jesús y como él hizo con los pequeños.
@Lucas 2:22
@Marcos 10:14-16
Algunas iglesias bautizan bebés porque en Hechos se bautizaron casas enteras. El texto no dice que hubiera bebés, y del carcelero dice que toda su casa creyó.
@Hechos 16:34`],
['preguntas', '¿Quien no habla en lenguas no tiene el Espíritu Santo?', 'Para no desanimarse', `
Enseñamos que las lenguas son la señal al recibir el bautismo del Espíritu Santo, por lo que leemos en Hechos.
@Hechos 10:45-46
Pero si todavía no las has hablado, eso no quiere decir que Dios te rechace. Él ya está obrando cuando te lleva a creer y a arrepentirte.
@1 Corintios 12:3
@Lucas 11:13
Nadie debe fingir ni presionar a otro. Y quien ya habló en lenguas también tiene que mostrar el fruto.
@Gálatas 5:22-23
Cuando Pablo pregunta si todos hablan lenguas, habla del don que se usa en el culto, que no todos tienen.
@1 Corintios 12:30`],
['preguntas', '¿Por qué no usan imágenes?', 'Adorar solo a Dios', `
Por el mandamiento de no hacer imágenes para inclinarse ante ellas.
@Éxodo 20:4-5
@Isaías 42:8
Dios es Espíritu y busca que lo adoren en espíritu y en verdad.
@Juan 4:23-24
Es lo que creemos, y no nos da derecho a romper ni burlarnos de lo que otros veneran. Pablo encontró una ciudad llena de ídolos y habló con respeto.
@Hechos 17:22-23`],
['preguntas', '¿Qué creen de la virgen María?', 'Bienaventurada', `
Creemos que María fue virgen cuando concibió a Jesús, y la respetamos por su fe y su obediencia.
@Lucas 1:30-31
@Lucas 1:48
No le oramos, porque la Biblia presenta un solo mediador, y ella misma se alegró en Dios su Salvador.
@1 Timoteo 2:5
@Lucas 1:46-47
Su consejo sigue siendo el mejor:
@Juan 2:5`],
['preguntas', '¿Por qué se reúnen en domingo y no guardan el sábado?', 'El primer día de la semana', `
Jesús resucitó el primer día de la semana, y los primeros cristianos se reunían ese día.
@Marcos 16:9
@Hechos 20:7
El sábado fue señal del pacto con Israel. Pablo pide no juzgar a nadie por los días.
@Éxodo 31:16-17
@Colosenses 2:16-17
@Romanos 14:5
El principio de descansar y apartar tiempo para Dios sigue siendo bueno.
@Marcos 2:27`],
['preguntas', '¿Una vez salvo, siempre salvo?', 'Perseverar', `
Creemos que el Señor guarda a los suyos y que nadie nos arrebata de su mano.
@Juan 10:28
Pero uno sí puede alejarse por su propia decisión, y por eso la Biblia nos advierte.
@1 Corintios 9:27
@Hebreos 3:12
No es para vivir con miedo de cada error. El hijo que se fue pudo volver, y su padre corrió a recibirlo.
@Lucas 15:20`],
['mandamientos', '1. No tendrás otros dioses', 'Dios primero', `
@Éxodo 20:3
# Qué significa
Dios no acepta compartir el primer lugar. Había sacado a Israel de la esclavitud, y le pidió fidelidad completa.
# Hoy
Un dios falso puede ser el dinero, una persona, el celular o uno mismo: aquello sin lo que creemos que no podemos vivir.
@Mateo 6:24
# Qué dijo Jesús
@Mateo 22:37-38
?¿Qué ocupa el primer lugar en tu tiempo y en tus pensamientos?`],
['mandamientos', '2. No te harás imagen', 'Adorar a Dios como él es', `
@Éxodo 20:4-5
# Qué significa
No se debe hacer una figura para inclinarse ante ella y adorarla. El Creador no cabe en algo hecho por nuestras manos.
@Isaías 40:18
# Hoy
También podemos inventar en la mente un Dios a nuestra medida, que nunca nos corrige. Hay que conocerlo por su Palabra.
@1 Juan 5:21
?¿Tu idea de Dios viene de la Biblia o de lo que te conviene?`],
['mandamientos', '3. No tomarás el nombre de Jehová en vano', 'Respeto por su nombre', `
@Éxodo 20:7
# Qué significa
No usar el nombre de Dios para mentir, jurar en falso, maldecir o bromear.
# Hoy
También se toma en vano cuando alguien dice "Dios me dijo" para manipular a otros, o cuando decimos ser cristianos y vivimos como si no.
@Tito 1:16
# Qué dijo Jesús
Que nuestra palabra valga sin necesidad de jurar.
@Mateo 5:37
?¿Cómo usas el nombre de Dios al hablar?`],
['mandamientos', '4. Acuérdate del día de reposo', 'Descansar y buscar a Dios', `
@Éxodo 20:8-10
# Qué significa
Israel descansaba el séptimo día, y también los siervos y los animales. Era un regalo para gente que venía de ser esclava.
@Deuteronomio 5:15
# Hoy
No guardamos el sábado como lo hacía Israel, pero sí apartamos tiempo para congregarnos y descansar.
@Colosenses 2:16-17
@Hebreos 10:25
# Qué dijo Jesús
@Marcos 2:27
?¿Tu semana tiene un espacio para Dios, para tu familia y para descansar?`],
['mandamientos', '5. Honra a tu padre y a tu madre', 'Respeto en la familia', `
@Éxodo 20:12
# Qué significa
Honrar es respetar, obedecer cuando somos pequeños y cuidar cuando ellos envejecen.
@Efesios 6:1-3
@1 Timoteo 5:4
# Si hubo daño
Honrar no es aguantar golpes ni abuso, ni guardar el secreto. Si te lastiman, díselo a un adulto de confianza o llama al 911. Pedir ayuda no es deshonrar.
# Para los papás
@Colosenses 3:21
?¿Qué puedes hacer esta semana para honrar a tus papás?`],
['mandamientos', '6. No matarás', 'La vida es de Dios', `
@Éxodo 20:13
# Qué significa
La vida humana es sagrada, porque Dios nos hizo a su imagen.
@Génesis 9:6
# Qué dijo Jesús
Fue hasta la raíz: el odio y el insulto.
@Mateo 5:21-22
# Hoy
Se guarda este mandamiento cuidando la vida, también la propia, y arreglando los pleitos a tiempo. Si alguna vez piensas en quitarte la vida, no te quedes solo: habla hoy con alguien de confianza o llama al 911. Tu vida vale.
@Romanos 12:18
?¿Guardas odio contra alguien?`],
['mandamientos', '7. No cometerás adulterio', 'Fidelidad', `
@Éxodo 20:14
# Qué significa
El matrimonio es un pacto, y engañar al cónyuge rompe ese pacto.
@Hebreos 13:4
# Qué dijo Jesús
Empieza en la mirada y en lo que dejamos crecer en el corazón.
@Mateo 5:27-28
# Cómo cuidarse
- Corta a tiempo las conversaciones que no harías delante de tu cónyuge.
- No busques fuera el cariño que falta en casa: habla y pide ayuda.
- Aléjate de la pornografía.
@Proverbios 6:27-28
# Si ya caíste
Hay perdón para quien se arrepiente y lo deja.
@Juan 8:11
?¿Qué límite necesitas poner hoy?`],
['mandamientos', '8. No hurtarás', 'Honradez', `
@Éxodo 20:15
# Qué significa
No tomar lo que no es nuestro.
# Hoy
También es robar no pagar lo que se debe, dar kilos incompletos, quedarse con el cambio, no pagarle bien al trabajador o cobrar por un trabajo que no se hizo.
@Levítico 19:35-36
@Santiago 5:4
# El cambio
@Efesios 4:28
Zaqueo devolvió lo que había quitado.
@Lucas 19:8
?¿Hay algo que tengas que devolver?`],
['mandamientos', '9. No hablarás falso testimonio', 'Decir la verdad', `
@Éxodo 20:16
# Qué significa
Primero se refería a mentir contra alguien en un juicio. También incluye cualquier mentira que dañe a otro.
# Hoy
Chismes, medias verdades, capturas de pantalla fuera de contexto y noticias falsas que compartimos sin revisar.
@Proverbios 6:16-19
@Efesios 4:25
?Antes de contar algo, ¿te preguntas si es verdad y si hace falta decirlo?`],
['mandamientos', '10. No codiciarás', 'Contentamiento', `
@Éxodo 20:17
# Qué significa
Los otros mandamientos se ven por fuera; este mira el corazón. Codiciar es querer lo del otro hasta que nos quita la paz.
# Qué dijo Jesús
@Lucas 12:15
# El remedio
Dar gracias y aprender a estar contento, sin dejar de trabajar por mejorar.
@Hebreos 13:5
@Filipenses 4:11
?¿Con quién te comparas, y qué te hace sentir?`],
['mandamientos', 'El mandamiento más grande', 'Amar a Dios y al prójimo', `
Le preguntaron a Jesús cuál era el principal mandamiento. Contestó con dos.
@Marcos 12:29-31
# Todo cabe aquí
Los primeros mandamientos enseñan a amar a Dios, y los demás, a amar al prójimo.
@Romanos 13:9-10
# El nuevo mandamiento
Jesús nos dio la medida: amar como él nos amó.
@Juan 13:34-35
# ¿Nos salvamos por cumplirlos?
No. La ley nos muestra el pecado, y Cristo nos salva. Después obedecemos porque lo amamos.
@Romanos 3:20
@Juan 14:15
?¿A quién te cuesta más amar?`],
['vida', 'El noviazgo', 'Conocerse con respeto y con propósito', `
La Biblia no habla del noviazgo como lo conocemos hoy, porque en aquel tiempo las familias arreglaban los matrimonios. Pero sí da principios claros. Para el cristiano, el noviazgo es el tiempo de conocerse para decidir si se van a casar.
# Qué sí
- Buscar a alguien que ame a Dios y lo demuestre con su vida.
@2 Corintios 6:14
@1 Corintios 7:39
- Orar y pedir consejo a los papás y al pastor.
@Proverbios 15:22
- Conocerse de verdad: carácter, familia, trabajo, planes y manera de enojarse.
- Tratarse con pureza y respeto.
@1 Timoteo 5:2
- Seguir sirviendo a Dios, estudiando, trabajando y viendo a los amigos.
# Qué no
- No adelantar la vida de casados. Las relaciones sexuales son para el matrimonio.
@1 Tesalonicenses 4:3-5
@1 Corintios 6:18
- No ponerse en tentación: a solas de noche, o con conversaciones y fotos que no deben ser.
@Romanos 13:14
- No jugar con los sentimientos ni andar con dos personas.
- No controlar: revisar el celular, prohibir amistades, amenazar o humillar no es amor.
@1 Corintios 13:4-5
# Señales de peligro
Si te grita, te golpea, te obliga a algo o te amenaza con lastimarse si lo dejas, busca ayuda y aléjate. No es tu tarea cambiarlo. En una emergencia, llama al 911.
# Si eres menor de edad
No hay prisa. Platícalo con tus papás. Un adulto no debe buscar noviazgo con un menor; si te pasa, cuéntaselo a alguien de confianza.
@Eclesiastés 3:1
# Si ya fallaron
Dios perdona y se puede empezar de nuevo. Hablen con el pastor.
@1 Juan 1:9
?¿Esta relación me acerca a Dios o me aleja?
?¿Me siento en paz y respetado, o con miedo?`],
['vida', 'Antes de casarse', 'Contar el costo', `
Una boda dura un día; el matrimonio, toda la vida. Jesús habló de sentarse a hacer cuentas antes de construir.
@Lucas 14:28
# De qué hablar antes
- Fe y en qué iglesia se van a congregar.
- Dinero, deudas y trabajo.
- Hijos: si quieren tenerlos y cómo los educarían.
- Dónde van a vivir y cómo tratar a las dos familias.
- Cómo resuelven los pleitos.
# Dejar y unirse
@Génesis 2:24
# No te cases
- Por presión, por miedo a quedarte solo o para salirte de tu casa.
- Pensando que después el otro va a cambiar.
@Amós 3:3
# Estar soltero también es bueno
@1 Corintios 7:32-34
?¿Ya hablaron de lo difícil, o solo de la fiesta?`],
['vida', 'El matrimonio', 'Un pacto delante de Dios', `
Dios hizo el matrimonio entre un hombre y una mujer, para toda la vida.
@Génesis 2:24
@Mateo 19:4-6
# Al esposo
Amar como Cristo amó a la iglesia: dando la vida, no dando órdenes.
@Efesios 5:25
@1 Pedro 3:7
# A la esposa
Respetar y apoyar a su marido, como al Señor.
@Efesios 5:22
@Efesios 5:33
# A los dos
El pasaje empieza pidiendo que se sometan unos a otros.
@Efesios 5:21
@Colosenses 3:19
# Para el diario
- Oren juntos, aunque sea un minuto.
- No se acuesten enojados.
- Hablen del dinero sin esconder nada.
- No ventilen sus pleitos en redes.
@Efesios 4:26
?¿Cuándo fue la última vez que le dijiste algo bueno a tu cónyuge?`],
['vida', 'Cuando hay violencia en casa', 'Dios no la aprueba', `
Golpear, amenazar, humillar u obligar es pecado. Ningún versículo le da derecho a nadie a hacerlo.
@1 Pedro 3:7
@Colosenses 3:19
@Salmo 11:5
# Si te está pasando
- No es tu culpa.
- Ponte a salvo tú y pon a salvo a tus hijos. Salir de la casa por seguridad no es falta de fe.
- En una emergencia, llama al 911.
- Cuéntaselo a alguien de confianza. Si no te cree, díselo a otra persona.
- Orar y perdonar no te obliga a quedarte en peligro ni a retirar una denuncia.
@Proverbios 22:3
# Si tú eres quien lastima
Arrepentirse es dejar de hacerlo, aceptar las consecuencias y buscar ayuda profesional, no solo pedir perdón.
@Proverbios 28:13
# Lo que nos toca como iglesia
@Proverbios 31:8-9`],
['vida', 'Los hijos', 'Criarlos con amor y firmeza', `
Los hijos son un regalo, no una carga ni una propiedad.
@Salmo 127:3
# Enseñarles a Dios en lo diario
En la casa, en el camino, al acostarse y al levantarse. Aprenden más de lo que ven que de lo que oyen.
@Deuteronomio 6:6-7
@Proverbios 22:6
# Corregir sin lastimar
La Biblia manda disciplinar, y también no provocarlos a ira. Corregir es enseñar con límites claros, no descargar el coraje ni golpear.
@Efesios 6:4
@Hebreos 12:11
# Para el diario
- Escúchalos sin el celular en la mano.
- Pídeles perdón cuando te equivoques.
- Conoce a sus amigos y lo que ven en internet.
- Créeles si te cuentan que alguien los tocó o los lastimó, y actúa de inmediato.
?¿Qué va a recordar tu hijo de ti?`],
['vida', 'Los amigos', 'Con quién te juntas', `
Nos parecemos a las personas con quienes caminamos.
@Proverbios 13:20
@1 Corintios 15:33
# Un buen amigo
Está en las malas y también te dice la verdad.
@Proverbios 17:17
@Proverbios 27:6
# ¿Y los que no creen?
Jesús comía con pecadores. No hay que aislarse, sino influir sin dejarse arrastrar.
@Lucas 5:30-32
@Mateo 5:14-16
?¿Tus amigos te ayudan a ser mejor? ¿Y tú a ellos?`],
['vida', 'Los jóvenes', 'Nadie tenga en poco tu juventud', `
Dios llamó a José, a Samuel, a David, a Jeremías y a María cuando eran jóvenes.
@1 Timoteo 4:12
@Jeremías 1:7
# Cómo mantenerse limpio
@Salmo 119:9
@2 Timoteo 2:22
# Disfruta, con cabeza
La Biblia no prohíbe la alegría. Pide recordar que daremos cuenta de lo que hacemos.
@Eclesiastés 11:9
@Eclesiastés 12:1
?¿Qué estás sembrando hoy que vas a cosechar en diez años?`],
['vida', 'La sexualidad y la pureza', 'Un regalo con su lugar', `
Dios creó la sexualidad y la llamó buena. Le puso un lugar: el matrimonio.
@Génesis 1:27-28
@1 Corintios 7:3-4
# Fuera de ese lugar
@1 Corintios 6:18-20
# La pornografía
Engaña, lastima el matrimonio y muchas veces se hace con personas explotadas. Si batallas con ella, cuéntaselo a alguien maduro y pon filtros en tu celular.
@Job 31:1
@Santiago 5:16
# Si abusaron de ti
Tú no pecaste ni perdiste valor. La culpa es de quien lo hizo. Mereces ayuda y que te crean.
@Salmo 34:18
# Si caíste
@Salmo 51:10
?¿Qué puerta necesitas cerrar?`],
['vida', 'El celular y las redes', 'Lo que veo, escribo y comparto', `
La Biblia no menciona el celular, pero sí lo que hacemos con los ojos, el tiempo y las palabras.
@Salmo 101:3
@Efesios 5:15-16
# Antes de publicar
¿Es verdad? ¿Ayuda? ¿Lo diría en persona?
@Efesios 4:29
# Cuidado con
- Compararte con vidas que solo enseñan lo bonito.
- Compartir cadenas y noticias sin revisar.
- Dar dinero, claves o fotos a alguien que no conoces.
- Hablar a escondidas con alguien que no es tu cónyuge.
@Lucas 8:17
?¿Cuánto tiempo pasas en el celular, y cuánto con Dios?`],
['vida', 'El trabajo', 'Como para el Señor', `
El trabajo existía antes del pecado. Es digno, sea en el campo, en la casa o en una oficina.
@Génesis 2:15
@Colosenses 3:23
# Si trabajas para otro
Puntualidad, honradez y hacerlo bien aunque nadie vea.
@Efesios 6:6
# Si das trabajo
Pagar lo justo y a tiempo.
@Colosenses 4:1
# Si no hay trabajo
No es vergüenza. Pablo reprende al que no quiere trabajar, no al que no encuentra.
@2 Tesalonicenses 3:10
@Filipenses 4:19
?¿Qué testimonio das en tu trabajo?`],
['vida', 'El dinero y las deudas', 'Administrar lo que Dios da', `
El dinero no es malo. El problema es amarlo.
@1 Timoteo 6:10
@Mateo 6:33
# Deudas
Quien debe pierde libertad. Si puedes evitarla, evítala; si ya debes, paga poco a poco y no te escondas.
@Proverbios 22:7
@Romanos 13:8
# Consejos sencillos
- Anota lo que entra y lo que sale.
- Aparta primero para Dios y para lo necesario.
- Guarda algo, aunque sea poco.
@Proverbios 6:6-8
- No firmes por otro lo que no podrías pagar.
@Proverbios 22:26-27
- Desconfía de quien promete dinero fácil, también si lo hace en nombre de Dios.
@Proverbios 13:11
?¿Tú manejas el dinero o el dinero te maneja a ti?`],
['vida', 'El perdón', 'Soltar la deuda', `
Perdonamos porque Dios nos perdonó más.
@Efesios 4:32
@Mateo 18:21-22
# Qué es
Dejar de cobrar la ofensa y entregarle la justicia a Dios.
@Romanos 12:19
# Qué no es
- No es decir que no pasó nada.
- No es olvidar de golpe: puede tomar tiempo.
- No es volver a confiar de inmediato. La confianza se gana.
- No es quedarse con quien te hace daño ni dejar de denunciar un delito.
# Si tú ofendiste
@Mateo 5:23-24
?¿A quién necesitas perdonar o pedirle perdón?`],
['vida', 'El enojo', 'Sentirlo sin pecar', `
Enojarse no siempre es pecado. Jesús se indignó ante la injusticia. El problema es lo que hacemos con el enojo.
@Efesios 4:26-27
@Santiago 1:19-20
# Qué ayuda
- Callar y alejarte unos minutos antes de contestar.
- Hablar bajito.
@Proverbios 15:1
- Decir lo que te dolió sin insultar.
- Pedir ayuda si ya has golpeado o roto cosas.
@Proverbios 16:32
?¿Quién paga tu mal humor?`],
['vida', 'La tristeza y la ansiedad', 'También le pasó a gente de fe', `
Elías quiso morirse, David lloró noches enteras y Jesús sintió angustia. Estar triste no significa que te falte fe.
@1 Reyes 19:4-5
@Salmo 42:11
@Mateo 26:38
# Lo que Dios promete
@Salmo 34:18
@Filipenses 4:6-7
@1 Pedro 5:7
# Fíjate cómo ayudó Dios a Elías
Lo dejó dormir, le dio de comer, lo escuchó y le mandó un compañero. Ora, y también descansa, come, habla y busca a un psicólogo o a un médico. No dejes tu medicina sin consultarlo.
# Si piensas en morir
Dilo hoy mismo a alguien de confianza y no te quedes solo. En México puedes llamar gratis, a cualquier hora, a la Línea de la Vida: 800 911 2000. Si estás en peligro, llama al 911.
@Salmo 23:4`],
['vida', 'El alcohol y las drogas', 'Libertad', `
La Biblia condena la borrachera y advierte del daño que trae.
@Efesios 5:18
@Proverbios 23:29-32
# Nuestro cuerpo
@1 Corintios 6:19-20
# Si ya no puedes dejarlo
No es solo cosa de voluntad. Ora, díselo al pastor y busca tratamiento. Quien bebe mucho todos los días no debe dejarlo de golpe sin un médico, porque puede ser peligroso.
@Juan 8:36
# Si es tu familiar
Ámalo sin encubrirlo ni darle dinero para seguir. Tú también necesitas apoyo.
@Gálatas 6:2
?¿Qué usas para no sentir?`],
['vida', 'La lengua y el chisme', 'Palabras que curan o lastiman', `
@Santiago 3:5-6
@Proverbios 18:21
# El chisme
Aunque sea verdad, contarlo sin necesidad hace daño. A veces se disfraza de "para que oren".
@Proverbios 11:13
@Proverbios 26:20
# Cómo arreglar un problema
Primero a solas con la persona, no con todos los demás.
@Mateo 18:15
# Lo que sí se debe decir
Avisar de un abuso o de un peligro no es chisme.
@Efesios 5:11
?¿Lo que dices ayuda a quien lo oye?`],
['vida', 'La tentación', 'Cómo resistir', `
Ser tentado no es pecado: Jesús fue tentado. Pecado es ceder.
@Hebreos 4:15
@Santiago 1:14-15
# Siempre hay salida
@1 Corintios 10:13
# Qué hacer
- Orar antes de que llegue el momento difícil.
@Mateo 26:41
- Usar la Palabra, como Jesús en el desierto.
@Mateo 4:4
- Huir. José dejó su ropa y salió corriendo.
@Génesis 39:12
- Tener a alguien a quien rendirle cuentas.
@Eclesiastés 4:9-10
?¿A qué hora y en qué lugar eres más débil?`],
['vida', 'La muerte de un ser querido', 'Llorar con esperanza', `
Jesús lloró ante la tumba de su amigo. Llorar no es falta de fe.
@Juan 11:35
@1 Tesalonicenses 4:13-14
# Lo que esperamos
@Juan 11:25
@Apocalipsis 21:4
# Para quien está de luto
No hay un plazo para dejar de extrañar. Come, descansa y deja que te acompañen. Si no puedes seguir con tu vida, busca ayuda.
# Para quien acompaña
Más vale estar callado y presente que dar explicaciones. No digas "ya no llores" ni "Dios lo necesitaba".
@Romanos 12:15
@Job 2:13`],
['vida', 'Hablar de Cristo a otros', 'Compartir la fe', `
Jesús nos mandó anunciar el evangelio a todos.
@Marcos 16:15
@Romanos 10:14
# Cómo empezar
- Ora por tres personas, por nombre.
- Cuenta tu historia: cómo eras, qué hizo Dios y cómo estás ahora.
@Marcos 5:19
- Escucha más de lo que discutes.
- Invítalos a la iglesia y acompáñalos.
@Juan 1:46
# Con buen modo
@1 Pedro 3:15
@Colosenses 4:5-6
?¿Quién te habló a ti de Cristo?`],
['vida', 'Ayudar al necesitado', 'Fe que se ve', `
@Santiago 2:15-17
@Proverbios 19:17
# Con quién empezar
Con la familia, con los hermanos de la fe y con quien tengamos enfrente.
@Gálatas 6:10
@1 Timoteo 5:8
# Sin presumir
@Mateo 6:3-4
# A Jesús mismo
@Mateo 25:40
?¿Qué necesidad conoces que sí puedes aliviar?`],
['apostoles', 'Lo que enseñó Pedro', 'Arrepentimiento, el nombre y el Espíritu Santo', `
Pedro recibió de Jesús las llaves del reino, y las usó el día de Pentecostés para decirle a la gente cómo entrar.
@Mateo 16:19
@Hechos 2:38
# Un solo Señor
Declaró que Jesús es Señor y Cristo, y que no hay otro nombre para ser salvos.
@Hechos 2:36
@Hechos 4:12
# El mismo mensaje para todos
Lo que predicó a los judíos lo mandó también en casa de Cornelio.
@Hechos 10:48
# El bautismo
@1 Pedro 3:21
?¿Por qué crees que Pedro dio la misma respuesta a judíos y gentiles?`],
['apostoles', 'Lo que enseñó Pablo', 'Dios manifestado en carne', `
Pablo conocía bien Deuteronomio 6:4. Al encontrarse con Jesús no aprendió a adorar a otro Dios: supo que Jesús era el Señor.
@Hechos 9:5
@1 Corintios 8:4
@Efesios 4:4-6
# Dios en Cristo
@2 Corintios 5:19
@1 Timoteo 3:16
@Colosenses 1:15
@Tito 2:13
# El bautismo en el nombre
Pablo mismo fue bautizado invocando el nombre del Señor, y en Éfeso bautizó en el nombre de Jesús.
@Hechos 22:16
@Hechos 19:5
?¿Qué frase de Pablo te ayuda más a explicar quién es Jesús?`],
['apostoles', 'Lo que enseñó Juan', 'Quien ve a Jesús ve al Padre', `
Juan anduvo con Jesús y escribió para que creyéramos en él.
@Juan 20:31
# La Palabra hecha carne
@Juan 1:1
@Juan 1:14
El Verbo es la Palabra de Dios, Dios mismo expresándose. No es otro Dios ni otra persona a su lado. Esa Palabra se hizo carne.
# Uno con el Padre
@Juan 10:30
@Juan 14:8-9
# El verdadero Dios
@1 Juan 5:20
# Un solo trono
@Apocalipsis 4:2
@Apocalipsis 1:8
?¿Qué quiso decir Jesús cuando le contestó a Felipe?`],
['apostoles', 'Lo que enseñaron Santiago y Judas', 'Creer en un Dios y vivirlo', `
Santiago dice que está bien creer que Dios es uno, y enseguida pide que esa fe se note.
@Santiago 2:19
@Santiago 2:26
# El buen nombre
Recuerda el nombre que fue invocado sobre los creyentes. Lo relacionamos con el bautismo.
@Santiago 2:7
# Judas
Pide defender la fe que se entregó una vez a los santos y termina alabando al Dios único.
@Judas 1:3
@Judas 1:25
?¿En qué se nota que crees en un solo Dios?`],
['apostoles', 'Lo que confesó Tomás', 'Señor mío, y Dios mío', `
Tomás era judío y sabía que solo se adora a un Dios. Al ver a Jesús resucitado le dijo las dos palabras que se le dicen a Dios.
@Juan 20:27-28
Jesús no lo corrigió. Al contrario, bendijo a los que creerían lo mismo sin haberlo visto.
@Juan 20:29
Un ángel, en cambio, no permitió que Juan lo adorara:
@Apocalipsis 22:8-9
?¿Le has dicho tú a Jesús: "Señor mío, y Dios mío"?`],
['apostoles', 'Jehová y Jesús', 'Lo que se dice de Jehová se dice de Jesús', `
Lo que el Antiguo Testamento dice de Jehová, el Nuevo lo dice de Jesús. No son dos: Jesús es Jehová que vino a salvarnos.
# El Salvador
@Isaías 43:11
@Tito 2:13
# El primero y el último
@Isaías 44:6
@Apocalipsis 1:17
# El Yo soy
@Éxodo 3:14
@Juan 8:58
# El pastor
@Salmo 23:1
@Juan 10:11
# El Creador
@Isaías 44:24
@Colosenses 1:16
# Ante quien se doblará toda rodilla
@Isaías 45:23
@Filipenses 2:10-11
# El que viene por nosotros
@Isaías 40:3
@Mateo 3:3
?Escoge un par de estos textos y explícaselo a alguien.`],
['apostoles', 'El nombre de Dios en la historia', 'De El Shaddai a Jesús', `
Dios fue dando a conocer su nombre poco a poco, según lo que hacía por su pueblo.
@Éxodo 6:3
# Nombres que muestran su obra
- Jehová proveerá.
@Génesis 22:14
- Jehová tu sanador.
@Éxodo 15:26
- Jehová es paz.
@Jueces 6:24
- Jehová, justicia nuestra.
@Jeremías 23:6
# Un nombre anunciado
@Zacarías 14:9
# El nombre que los reúne
Jesús significa "Jehová salva". En él se cumple todo lo que esos nombres prometían.
@Mateo 1:21
@Filipenses 2:9
?¿Cuál de estos nombres necesitas recordar hoy?`],
['apostoles', 'El Hijo de Dios', 'Dios en carne', `
¿Por qué se llama Hijo? El ángel lo explicó: porque el Espíritu Santo vendría sobre María, el niño sería llamado Hijo de Dios.
@Lucas 1:35
# El Hijo tiene un comienzo como hombre
Dios es eterno, y el Hijo nació de mujer cuando llegó el tiempo.
@Gálatas 4:4
@Hebreos 1:5
# El Padre estaba en él
@Juan 14:10
@Isaías 9:6
# Por qué hacía falta un hombre
Dios es Espíritu, y un espíritu no tiene sangre ni muere. Tomó un cuerpo para derramar su sangre por nosotros.
@Hechos 20:28
@Hebreos 2:14
Por eso, cuando Jesús ora, tiene hambre o muere, vemos su humanidad; cuando perdona, crea o calma el mar, vemos su divinidad.
?¿Qué te dice de Dios que él mismo haya venido?`],
['apostoles', 'El Espíritu es uno', 'Espíritu de Dios y Espíritu de Cristo', `
No hay varios Espíritus divinos. La Biblia lo llama Espíritu de Dios, Espíritu de Cristo y Espíritu Santo, y es el mismo.
@Efesios 4:4
@Romanos 8:9
@2 Corintios 3:17
# Jesús prometió venir
Al hablar del Consolador, Jesús dijo que él mismo vendría.
@Juan 14:16-18
# Cristo en nosotros
@Colosenses 1:27
@Gálatas 4:6
Quien recibe el Espíritu Santo tiene a Cristo viviendo en él.
?¿Cómo cambia tu día saber que Cristo vive en ti?`],
['apostoles', 'Todos los bautismos de Hechos', 'Cómo lo hizo la primera iglesia', `
Este es el recorrido, para que lo leas con tu Biblia.
# Jerusalén
@Hechos 2:38
# Samaria
@Hechos 8:12
@Hechos 8:16
# El etíope
@Hechos 8:38
# Pablo
@Hechos 22:16
# Cornelio
@Hechos 10:48
# Lidia y el carcelero, en Filipos
@Hechos 16:15
@Hechos 16:33
# Corinto
@Hechos 18:8
@1 Corintios 1:13
# Éfeso
@Hechos 19:5
Cada vez que Hechos menciona el nombre, es el de Jesús. En ninguno se repiten los títulos Padre, Hijo y Espíritu Santo.
?¿Qué tienen en común todos estos relatos?`],
['apostoles', 'El plan de salvación', 'Muerte, sepultura y resurrección', `
Pablo resume el evangelio en tres hechos: Cristo murió, fue sepultado y resucitó.
@1 Corintios 15:3-4
# Nosotros lo obedecemos así
- Morimos al pecado cuando nos arrepentimos.
@Hechos 3:19
- Somos sepultados con él en el bautismo, en su nombre.
@Romanos 6:4
- Resucitamos a vida nueva por el Espíritu Santo.
@Romanos 8:11
# Nacer de nuevo
@Juan 3:5
@Tito 3:5
Las tres cosas están juntas en la respuesta de Pedro.
@Hechos 2:38
?¿En qué paso vas?`],
['estudios', 'El fruto del Espíritu', 'Nueve cosas que Dios hace crecer', `
Es un solo fruto con nueve partes, y crece con el tiempo.
@Gálatas 5:22-23
# Hacia Dios
Amor, gozo y paz.
@Romanos 5:5
# Hacia los demás
Paciencia, benignidad y bondad.
@Colosenses 3:12
# Hacia uno mismo
Fe, mansedumbre y templanza, que es dominio propio.
@Proverbios 25:28
# Cómo crece
@Juan 15:4
?¿Qué parte está más verde en ti?`],
['estudios', 'La armadura de Dios', 'Efesios 6', `
Nuestra lucha no es contra personas.
@Efesios 6:12
# Las piezas
- El cinto de la verdad: vivir sin mentira.
- La coraza de justicia: un corazón recto.
- El calzado del evangelio: listos para anunciar la paz.
- El escudo de la fe: apaga las dudas.
- El yelmo de salvación: cuida los pensamientos.
- La espada del Espíritu: la Palabra de Dios.
@Efesios 6:14-17
# Y todo con oración
@Efesios 6:18
?¿Qué pieza sueles olvidar?`],
['estudios', 'El Padre nuestro', 'Cómo enseñó Jesús a orar', `
@Mateo 6:9-13
# Frase por frase
- Padre nuestro: hablamos con confianza, y como familia.
- Santificado sea tu nombre: primero va él.
- Venga tu reino: que se haga lo suyo, no lo mío.
- El pan de cada día: pedimos lo necesario.
- Perdónanos, como perdonamos: no se puede una cosa sin la otra.
- Líbranos del mal: reconocemos que somos débiles.
# Es un modelo
Jesús pidió no repetir palabras sin pensar.
@Mateo 6:7
?¿Cuál de estas frases te cuesta más decir en serio?`],
['estudios', 'Las bienaventuranzas', 'Los felices según Jesús', `
Jesús llama dichosos a los que el mundo no envidia.
@Mateo 5:3-6
@Mateo 5:7-10
# Qué quieren decir
- Pobres en espíritu: saben que necesitan a Dios.
- Los que lloran: sienten dolor por el mal.
- Los mansos: tienen fuerza, pero bajo control.
- Los que tienen hambre de justicia: desean lo recto.
- Los misericordiosos: perdonan y ayudan.
- Los de limpio corazón: no tienen doble cara.
- Los pacificadores: no solo evitan pleitos, los arreglan.
?¿Cuál quieres pedirle a Dios?`],
['estudios', 'Las parábolas de Jesús', 'Historias que enseñan', `
Jesús tomaba cosas del campo y de la casa para enseñar.
@Mateo 13:34
# El sembrador
La semilla es buena; lo que cambia es la tierra.
@Mateo 13:23
# Los dos cimientos
Los dos oyeron, pero solo uno obedeció.
@Mateo 7:24-25
# El tesoro escondido
El reino vale más que todo.
@Mateo 13:44
# Los talentos
Dios pide usar lo que dio, no lo que no dio.
@Mateo 25:21
# Las diez vírgenes
Nadie puede prestarte su preparación.
@Mateo 25:13
?¿En cuál te ves hoy?`],
['estudios', 'La vida de David', 'Un hombre conforme al corazón de Dios', `
@Hechos 13:22
# El pastor
Aprendió a confiar en Dios cuando nadie lo veía.
@1 Samuel 17:37
# El perseguido
No se vengó de Saúl.
@1 Samuel 24:6
# El rey que cayó
Pecó con Betsabé e hizo matar a Urías. Cuando lo confrontaron, no culpó a nadie.
@2 Samuel 12:13
@Salmo 51:4
# El adorador
@Salmo 27:4
?¿Cómo reaccionas cuando te corrigen?`],
['estudios', 'La vida de Pedro', 'De pescador a apóstol', `
# Lo llamó Jesús
@Mateo 4:19
# Confesó y también falló
Dijo quién era Jesús, y poco después lo negó.
@Mateo 16:16
@Lucas 22:61-62
# Fue restaurado
Tres veces lo negó, y tres veces le preguntó Jesús si lo amaba.
@Juan 21:17
# Lleno del Espíritu Santo
El que tuvo miedo ante una criada predicó ante miles.
@Hechos 2:14
?¿Crees que Dios puede usarte después de fallar?`],
['estudios', 'Mujeres de la Biblia', 'Fe y valentía', `
Dios contó con mujeres en toda la historia.
# Débora, jueza y profetisa
@Jueces 4:4
# Ana, que oró
@1 Samuel 1:27
# Ester, que arriesgó su vida
@Ester 4:14
# María, que obedeció
@Lucas 1:38
# María Magdalena, que anunció
Fue la primera enviada a contar que Jesús resucitó.
@Juan 20:18
# Priscila, que enseñó
Con su esposo Aquila le explicó mejor el camino de Dios a Apolos.
@Hechos 18:26
?¿Cuál de ellas te anima más?`],
['estudios', 'La fe', 'Confiar y caminar', `
@Hebreos 11:1
@Hebreos 11:6
# De dónde viene
@Romanos 10:17
# Puede empezar pequeña
@Mateo 17:20
# Convive con preguntas
Un padre lo dijo con sinceridad:
@Marcos 9:24
# Se demuestra
@Santiago 2:17
?¿Qué paso de fe has estado posponiendo?`],
['estudios', 'El tabernáculo', 'Un camino que apunta a Cristo', `
Dios mandó hacer una tienda para habitar en medio de su pueblo.
@Éxodo 25:8
# El recorrido
- El altar: ahí moría el sacrificio. Cristo es el Cordero.
@Juan 1:29
- La fuente de agua: los sacerdotes se lavaban.
@Éxodo 30:18-19
- El candelero y el pan: Jesús es la luz y el pan de vida.
@Juan 8:12
@Juan 6:35
- El velo y el lugar santísimo: al morir Jesús, el velo se rompió.
@Mateo 27:51
# Hoy
@Hebreos 10:19-20
Muchos ven ahí una figura del altar del arrepentimiento, el agua del bautismo y la presencia del Espíritu.
?¿En qué parte del camino te has quedado?`],
['estudios', 'La sangre de Cristo', 'El precio de nuestra libertad', `
# Desde el principio
La sangre del cordero protegió las casas en Egipto.
@Éxodo 12:13
# El Cordero de Dios
@Juan 1:29
@1 Pedro 1:18-19
# Lo que hace
- Perdona.
@Efesios 1:7
- Limpia.
@1 Juan 1:7
- Nos da entrada a la presencia de Dios.
@Hebreos 10:19
# Dios la dio
La iglesia fue comprada con la sangre de Dios mismo manifestado en carne.
@Hechos 20:28
?¿Vives como alguien comprado a tan alto precio?`],
['estudios', 'Los "Yo soy" de Jesús', 'Siete cosas que dijo de sí mismo', `
Dios se presentó a Moisés como "Yo soy". En el Evangelio de Juan, Jesús usa esas mismas palabras.
@Éxodo 3:14
@Juan 8:58
# El pan de vida
@Juan 6:35
# La luz del mundo
@Juan 8:12
# La puerta
@Juan 10:9
# El buen pastor
@Juan 10:11
# La resurrección y la vida
@Juan 11:25
# El camino, la verdad y la vida
@Juan 14:6
# La vid verdadera
@Juan 15:1
?¿Cuál necesitas más en este momento?`],
['estudios', 'Las profecías que Jesús cumplió', 'Anunciado siglos antes', `
Compara lo que se anunció con lo que pasó.
# Nacería en Belén
@Miqueas 5:2
@Lucas 2:4-7
# De una virgen
@Isaías 7:14
@Mateo 1:22-23
# Entraría en un asno
@Zacarías 9:9
@Mateo 21:7
# Sufriría por nosotros
@Isaías 53:5
@1 Pedro 2:24
# Echarían suertes sobre su ropa
@Salmo 22:18
@Juan 19:24
# Resucitaría
@Salmo 16:10
@Hechos 2:31
?¿Cuál de estas te sorprende más?`],
['estudios', 'Nicodemo y el nuevo nacimiento', 'Juan 3', `
Nicodemo era maestro de la ley y buscó a Jesús de noche. Sabía mucho de religión, y Jesús le dijo que le faltaba nacer.
@Juan 3:3
# De agua y del Espíritu
@Juan 3:5
Lo entendemos como el bautismo en agua y el del Espíritu Santo.
@Tito 3:5
# Como el viento
No se ve, pero se nota por lo que mueve.
@Juan 3:8
# Qué pasó con Nicodemo
Primero fue de noche. Al final dio la cara y ayudó a sepultar a Jesús.
@Juan 19:39
?¿Se nota en tu vida que has nacido de nuevo?`],
['estudios', 'El Salmo 23, frase por frase', 'El Señor es mi pastor', `
# "Jehová es mi pastor"
@Salmo 23:1
No dice "un pastor", sino "mi pastor".
# "En lugares de delicados pastos"
@Salmo 23:2-3
El pastor sabe cuándo la oveja necesita descansar.
# "Aunque ande en valle de sombra de muerte"
@Salmo 23:4
No promete quitar el valle, sino acompañar.
# "Aderezarás mesa"
@Salmo 23:5
Cuida aun cuando hay enemigos cerca.
# "En la casa de Jehová moraré"
@Salmo 23:6
# Quién es ese pastor
@Juan 10:14
?¿En qué parte del salmo estás hoy?`],
['estudios', 'Las siete palabras de la cruz', 'Lo que dijo Jesús al morir', `
# Perdón
@Lucas 23:34
# Esperanza
@Lucas 23:43
# Cuidado
Pensó en su madre aun con dolor.
@Juan 19:26-27
# Soledad
Como hombre, sintió todo el peso del pecado. Son las primeras palabras del Salmo 22, que termina en victoria.
@Mateo 27:46
# Sed
@Juan 19:28
# Victoria
@Juan 19:30
# Confianza
@Lucas 23:46
?¿Qué palabra te habla más hoy?`],
['estudios', 'Las siete iglesias de Apocalipsis', 'Mensajes de Jesús', `
Jesús mandó un mensaje a siete iglesias. A casi todas les reconoce algo, les corrige algo y les promete algo.
# Éfeso: perdió su primer amor
@Apocalipsis 2:4-5
# Esmirna: fiel en la prueba
@Apocalipsis 2:10
# Pérgamo: toleraba lo malo
@Apocalipsis 2:14
# Tiatira: amor, pero sin cuidado de la doctrina
@Apocalipsis 2:19-20
# Sardis: parecía viva
@Apocalipsis 3:1-2
# Filadelfia: poca fuerza y puerta abierta
@Apocalipsis 3:8
# Laodicea: tibia
@Apocalipsis 3:15-16
@Apocalipsis 3:20
?¿A cuál se parece más tu vida?`],
['estudios', 'La vida de José', 'De la cisterna al palacio', `
# El soñador
@Génesis 37:5
# El esclavo honrado
@Génesis 39:2
# Cuando lo tentaron
@Génesis 39:9
# El olvidado
El copero prometió ayudarlo y no se acordó.
@Génesis 40:23
# El gobernador
@Génesis 41:39-40
# El que perdonó
@Génesis 50:20
Perdonar no fue decir que no pasó nada. José lloró, probó si sus hermanos habían cambiado y luego los cuidó.
?¿Qué hizo Dios en José mientras esperaba?`],
['estudios', 'La vida de Moisés', 'Un hombre que decía "no puedo"', `
# Salvado del agua
@Éxodo 2:10
# Sus pretextos
@Éxodo 3:11
@Éxodo 4:10
# La respuesta de Dios
@Éxodo 4:12
# El que intercedía
@Éxodo 32:32
# Su carácter
@Números 12:3
# Su error
Golpeó la roca con enojo y no entró a la tierra.
@Números 20:12
# Su amistad con Dios
@Éxodo 33:11
?¿Qué pretexto le has puesto a Dios?`],
['estudios', 'La vida de Elías', 'Fuerte y también frágil', `
# Oraba como nosotros
@Santiago 5:17
# Valiente
@1 Reyes 18:21
# Agotado
Después de su gran victoria, quiso morirse.
@1 Reyes 19:4
# Cómo lo trató Dios
Lo dejó dormir y le dio de comer antes de hablarle.
@1 Reyes 19:5-6
# La voz suave
@1 Reyes 19:12
# No estaba solo
@1 Reyes 19:18
?Si estás agotado, ¿ya descansaste, comiste y se lo contaste a alguien?`],
['estudios', 'La vida de Pablo', 'De perseguidor a predicador', `
# Antes
@Hechos 8:3
# El encuentro
@Hechos 9:4-6
# Su bautismo
@Hechos 9:18
# Lo que sufrió
@2 Corintios 11:24-26
# Lo que aprendió
@Filipenses 4:12-13
# Lo que le importaba
@Filipenses 3:7-8
# Cómo terminó
@2 Timoteo 4:7
?¿Qué quieres poder decir al final de tu carrera?`],
['estudios', 'La Pascua y Cristo', 'El cordero en Éxodo y en los Evangelios', `
# Un cordero sin defecto
@Éxodo 12:5
@1 Pedro 1:19
# La sangre en la puerta
@Éxodo 12:7
@Romanos 5:9
# No le quebraron ningún hueso
@Éxodo 12:46
@Juan 19:33
# Un pueblo que sale libre
@Éxodo 12:31
@Juan 8:36
# Nuestra Pascua
@1 Corintios 5:7
?¿De qué te sacó el Señor?`],
['estudios', 'La adoración', 'Más que cantar', `
Adorar es rendirse a Dios con toda la vida.
@Romanos 12:1
# Cómo adoraban
- Con la voz.
@Salmo 95:1
- Con las manos.
@Salmo 134:2
- De rodillas.
@Salmo 95:6
- Con danza.
@2 Samuel 6:14
- En silencio.
@Habacuc 2:20
# Lo que Dios busca
@Juan 4:23
# Lo que no acepta
Cantos sin justicia.
@Amós 5:23-24
?¿Tu vida del lunes adora igual que la del domingo?`],
['estudios', 'La oración en la Biblia', 'Cómo oraron otros', `
# Ana, con lágrimas
@1 Samuel 1:10
# Salomón, con humildad
@1 Reyes 3:9
# Ezequías, con su problema en la mano
@2 Reyes 19:14
# Daniel, con constancia
@Daniel 6:10
# El publicano, con honestidad
@Lucas 18:13
# Jesús, con entrega
@Lucas 22:42
# La iglesia, unida
@Hechos 4:31
# Cuando no hay palabras
@Romanos 8:26
?¿A cuál se parece tu oración?`],
['estudios', 'La esperanza en el sufrimiento', 'Qué hacer cuando duele', `
# Jesús no lo escondió
@Juan 16:33
# No siempre es castigo
@Juan 9:3
# Se vale llorar y preguntar
@Salmo 13:1
# Dios acompaña
@Isaías 43:2
# Puede traer fruto
@Romanos 5:3-4
# No será para siempre
@2 Corintios 4:17-18
# Mientras tanto
Deja que otros te ayuden. Buscar al pastor, a la familia o a un profesional también es parte de cómo Dios cuida.
@Gálatas 6:2
?¿Quién sabe por lo que estás pasando?`]
];
