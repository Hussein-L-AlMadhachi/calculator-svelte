
export class Calculator {

    buffers = ["",""];
    select = 0;
    operation = "";

    input( character:string ) : string {
        if ( this.buffers[this.select].length > 9 ) {
            return this.getActive();
        }

        if ( character === "0" && this.getActive() === "0" ) {
            return this.getActive();
        }
        
        if ( this.buffers[this.select].includes(".") && character === "." ){
            return this.getActive();
        }

        this.buffers[this.select] += character;
        return this.getActive();
    }

    clear() : string {
        this.buffers[ this.select ] = "";
        return this.getActive();
    }
    
    clearAll() : string {
        this.buffers = ["",""];
        this.operation = "";
        this.select = 0;
        return this.getActive();
    }

    setOperation( op:string ) : string {
        if ( this.select == 1 ) {
            this.calculate();
            this.operation = op;
            this.select = 1;
            return this.getActive();
        }

        if (op === "±"){
            if ( this.getActive() === "0" ) {
                return "0";
            }

            this.buffers[ this.select ] = (parseFloat(this.buffers[ this.select ]) * -1).toString();
            return this.getActive();

        } else if ( op === "√"){
            if ( this.getActive() === "0" ) {
                return "0";
            } else if ( parseFloat(this.getActive()) < 0 ) {
                return this.error( "Undefined" );
            }

            this.buffers[ this.select ] = Math.sqrt(parseFloat(this.buffers[ this.select ])).toPrecision(10).toString();
            return this.getActive();
        }
        
        this.operation = op;
        this.select = 1;
        return this.getActive();
    }

    calculate() : string {
        let a = parseFloat(this.buffers[0]);
        let b = parseFloat(this.buffers[1]);

        a = isNaN(a) ? 0 : a;
        b = isNaN(b) ? 0 : b;

        let result = 0;

        switch (this.operation) {
            case "":
                result = a;
                break;
            case "+":
                result = a + b;
                break;
            case "-":
                result = a - b;
                break;
            case "×":
                result = a * b;
                break;
            case "÷":
                if ( b===0 ) {
                    return this.error( "Undefined" );
                } else {
                    result = a / b;
                }
                break;
        }

        result = parseFloat(result.toPrecision(10));

        // length check
        if ( result > 9999999999 ) {
            return this.error( "overflow" );
        }

        this.buffers[0] = result.toString();
        this.buffers[1] = "";
        this.operation = "";
        this.select = 0;

        return this.getActive();
    }

    protected error( label:string ) : string {
        this.buffers[0] = "";
        this.buffers[1] = "";
        this.operation = "";
        this.select = 0;
        return label;
    }

    getActive(){
        const result = this.buffers[this.select];
        return result === "" ? "0": result;
    }
}