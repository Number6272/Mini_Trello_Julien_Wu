function app() {




    return {
        tasks: [] ,
        showModal: false ,
        editing: null ,
        deleting: null ,
        search: '',
        filter: 'all' ,
        form: { title: '', description: '', status: 'todo'} ,




        load() {
            const saved= localStorage.getItem('tasks') ;
            if (saved) this.tasks =JSON.parse(saved);
        },



        save() {
            if(!this.form.title || !this.form.description) return ;
            

            if (this.editing){

                const task =this.tasks.find(t => t.id === this.editing) ;
                Object.assign(task, this.form) ;

            } else {


                this.tasks.push({
                    id: Date.now() ,
                    ...this.form ,
                    createdAt: new Date().toISOString()
                });


            }


            
            localStorage.setItem('tasks', JSON.stringify(this.tasks));
            this.closeModal() ;
        },



        edit (task){
            this.editing =task.id;
            this.form= { ...task };
            this.showModal= true;
        },


 
        confirmDelete() {
            this.tasks = this.tasks.filter(t => t.id !== this.deleting);
            localStorage.setItem('tasks', JSON.stringify(this.tasks));
            this.deleting = null;
        },


        updateStatus(id, status) {
            const task = this.tasks.find(t => t.id === id);
            task.status = status;
            localStorage.setItem('tasks', JSON.stringify(this.tasks));

        },



        closeModal() {
            this.showModal = false;
            this.editing = null;
            this.form = { title: '', description: '', status: 'todo' };

        },


        filtered() {
            let result = this.tasks;
            
            if (this.filter !== 'all') {
                result = result.filter(t => t.status === this.filter);
            }
            
            if (this.search) {
                result = result.filter(t => 
                    t.title.toLowerCase().includes(this.search.toLowerCase())
                );
            }
            
            return result;
        },




        count(status) {
            return this.tasks.filter(t => t.status === status).length;
        },



        borderColor(status) {
            return {
                'todo': 'border-yellow-500',
                'inprogress': 'border-blue-500',
                'done': 'border-green-500'
            }[status];

        },



        statusBg(status) {

            return {
                'todo': 'bg-yellow-50',
                'inprogress': 'bg-blue-50',
                'done': 'bg-green-50'
            }[status];

        },

        statusBadge(status) {
            return {
                'todo': 'bg-yellow-200 text-yellow-800',
                'inprogress': 'bg-blue-200 text-blue-800',
                'done': 'bg-green-200 text-green-800'
            }[status];

        },



        statusText(status) {
            return {
                'todo': 'À faire',
                'inprogress': 'En cours',
                'done': 'Terminé'
            }[status];


        },
    }    


}