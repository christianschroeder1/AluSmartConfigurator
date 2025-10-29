export class Transform{

    static Rotatearound(model,point,angle){

        // 1. Verschiebe das Objekt so, dass der Pivotpunkt im Ursprung ist
        model.position.sub(point);
        model.rotateY(angle);
        // 3. Verschiebe das Objekt wieder zurück
        model.position.add(point);
 
    }


}