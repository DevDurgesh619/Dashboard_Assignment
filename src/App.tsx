
import { useState } from 'react';
import AddWidgetModal from './components/AddModal'
import Dashboard from './components/Dashboard'

function App() {
const [isModalOpen, setModalOpen] = useState(false);

  return(
    <div>
      <header>
        <div className='flex justify-between mr-3 ml-3 p-2'>
           <h1>CNAPP Dashboard</h1>
           <button onClick={() => setModalOpen(true)}
            className='px-2 py-1 border rounded-md bg-white text-md text-slate-500 font-normal text-sm hover:bg-gray-100'>+ Add Widget</button>
        </div>
      </header>
      <AddWidgetModal 
        isOpen={isModalOpen} 
        onClose={() => setModalOpen(false)} 
      />
      <Dashboard/>
    </div>
    
  )
}
export default App
