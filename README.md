# Texte olive

Ce mod pour Claude Code affiche les messages que vous envoyez en vert olive dans l'application de bureau Claude. Il utilise un olive foncé en mode clair et un olive plus lumineux en mode sombre, pour que le texte reste lisible.

## Ce qui ne change pas

- le texte pendant que vous tapez : l'application garde sa propre couleur ;
- les réponses de Claude ;
- l'affichage dans un terminal.

Une seule apparence est active à la fois : ce mod remplace celle d'un autre mod de couleurs, ou est remplacé par elle.

## Installation

Dans une session Claude Code ouverte dans un terminal :

```
/plugin install texte-olive --marketplace demy974/texte-olive
```

Répondez `y`, puis choisissez la portée « user » pour l'avoir dans toutes vos sessions.

Dans l'application de bureau : cliquez sur + à côté de la zone de message, puis Plugins, Add marketplace, saisissez `demy974/texte-olive`, puis Add plugin.

## Changer la teinte

Modifiez les deux couleurs dans `hooks/register.ts`.

## Licence

MIT
