export interface Etudiant{
    id?: number,
    prenom: string,
    nom: string,
    adresse?: string,
    tel?: number,
    email: string,
    photoProfil?:string,
}

export interface Plat {
    nom_plat: string,
    prix: number,
    description: string,
    image?: string
}