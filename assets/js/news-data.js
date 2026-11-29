/*
ACTUALITÉS DU CLUB — FICHIER À MODIFIER

Pour ajouter une actualité :
1. Copiez un bloc { ... },
2. Collez-le dans NEWS,
3. Modifiez les valeurs,
4. Committez le fichier sur GitHub.

- date : AAAA-MM-JJ
- endDate : facultatif
- type : Stage, Événement, Compétition, Vie du club...
- image : chemin local ou URL ; "" si aucune image
- link : lien facultatif ; "" si aucun
- featured : true = mise en avant en grand
- status : texte court facultatif
*/
const NEWS = [
 
  {
  date: "2026-12-17",
  type: "Événement",
  title: "Gala de Noël du GUC Gymnastique & Danse",
  summary: "Venez découvrir les performances de nos gymnastes lors de notre gala de Noël, le jeudi 17 décembre 2026, de 19h à 21h, dans la halle des sports du gymnase de la faculté de médecine de La Tronche. Au programme : gymnastique, danse, émotions et partage ! La soirée se clôturera autour d'un apéritif convivial et participatif, où chacun et chacune est invité·e à apporter quelque chose à partager. Entrée gratuite, ouverte à toutes et tous. Venez nombreux encourager nos gymnastes !",
  image: "",
  link: "",
  featured: true,
  status: "Entrée libre et gratuite"
},
  {
    date: "2026-12-17",
    endDate: "2026-12-17",
    type: "Gala",
    title: "Gala de Noël",
    summary: "À l’occasion de notre concours de dessin d’Halloween, nos jeunes adhérentes ont laissé libre cours à leur imagination, mêlant gymnastique, sorcières et créatures fantastiques. Découvrez les cinq réalisations de nos artistes en herbe, âgées de 5 à 10 ans. Un grand bravo à Maëline, Sarah, Tasnim, Hamalya et Zoïa pour leur créativité et leur enthousiasme ! 👏",
    image: "/assets/images/Divers/Halloween 2026.png",
    link: "",
    linkLabel: "",
    featured: true,
    status: ""
  }
  {
    date: "2026-11-01",
    endDate: "2026-11-01",
    type: "Divers",
    title: "🎃 Halloween : quand la gymnastique rencontre la créativité !",
    summary: "À l’occasion de notre concours de dessin d’Halloween, nos jeunes adhérentes ont laissé libre cours à leur imagination, mêlant gymnastique, sorcières et créatures fantastiques. Découvrez les cinq réalisations de nos artistes en herbe, âgées de 5 à 10 ans. Un grand bravo à Maëline, Sarah, Tasnim, Hamalya et Zoïa pour leur créativité et leur enthousiasme ! 👏",
    image: "/assets/images/Divers/Halloween 2026.png",
    link: "",
    linkLabel: "",
    featured: true,
    status: ""
  }
  {
    date: "2026-10-21",
    endDate: "2026-10-23",
    type: "Stage",
    title: "Stage de gymnastique rythmique",
    summary: "Deux journées pour progresser en technique corporelle, manipulation d’engins et chorégraphie.                         ATTENTION, inscription obligatoire - Date limite 18 octobre par sms ou guc.gym.danse@gmail.com",
    image: "/assets/images/Stage/STAGE_OCTOBRE_2026.png",
    link: "inscription.html",
    linkLabel: "Contactez nous pour en savoir plus",
    featured: false,
    status: "Inscriptions ouvertes"
  }

];
