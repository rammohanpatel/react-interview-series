import {useState} from 'react';

export default function Accordion() {

  const listOfAccordions = [
    {
        title:'HTML',
        content: `The HyperText Markup Language or HTML is the standard markup language
         for documents designed to be displayed in a web browser.`
    },
    {
        title:'CSS',
        content: `Cascading Style Sheets is a style sheet language
            used for describing the presentation of a document
            written in a markup language such as HTML or XML.`
    },
    {
        title:'JS',
        content: `JavaScript, often abbreviated as JS, is a
            programming language that is one of the core
            technologies of the World Wide Web, alongside HTML
            and CSS.`
    }
  ]

  const [isOpen, setIsOpen] = useState(Array(listOfAccordions.length).fill(false));

  const handleAccordionToggle = (index:number)=>{
    setIsOpen(prev=> prev.map((key,i)=>i===index?!key:key))
  }

  return (
    <div className='accordion-container'>
        {
            listOfAccordions.map((item,index)=>(
                <div key={index}>
                    <div>
                        {item.title}{' '}
                        <button onClick={()=> handleAccordionToggle(index)}>
                            <span
                                aria-hidden={true}
                                className={`accordion-icon ${isOpen[index] ? 'accordion-icon--rotated':''}`}
                            />
                        </button>
                    </div>
                    {isOpen[index] && (
                        <div>
                            {item.content}
                        </div>
                    )}
                </div>
            ))
        }
    </div>
  );
}
