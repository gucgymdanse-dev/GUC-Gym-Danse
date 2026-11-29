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
    date: "2026-11-01",
    endDate: "2026-11-01",
    type: "Concours",
    title: "🎃 Halloween : quand la gymnastique rencontre la créativité !",
    summary: "À l’occasion de notre concours de dessin d’Halloween, nos jeunes adhérentes ont laissé libre cours à leur imagination, mêlant gymnastique, sorcières et créatures fantastiques. Découvrez les cinq réalisations de nos artistes en herbe, âgées de 5 à 10 ans. Un grand bravo à Maëline, Sarah, Tasnim, Hamalya et Zoïa pour leur créativité et leur enthousiasme ! 👏",
    image: "/assets/images/Stage/STAGE_OCTOBRE_2026.png",
    link: "",
    linkLabel: "",
    featured: true,
    status: "Inscriptions ouvertes"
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
