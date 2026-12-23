import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export const dateFuture = (control: AbstractControl): ValidationErrors | null => {
        if(new Date(control.value).getTime() < new Date().getTime())
            return {"datePasse" : true}        
        return null
    }