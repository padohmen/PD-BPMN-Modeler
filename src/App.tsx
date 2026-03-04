import React, { useEffect, useRef, useState } from 'react';
// @ts-ignore
import BpmnModeler from 'bpmn-js/lib/Modeler';
// @ts-ignore
import { layoutProcess } from 'bpmn-auto-layout';
import { Maximize, ZoomIn, ZoomOut, Code, LayoutTemplate, Save, FolderOpen, Image as ImageIcon } from 'lucide-react';

import 'bpmn-js/dist/assets/diagram-js.css';
import 'bpmn-js/dist/assets/bpmn-js.css';
import 'bpmn-js/dist/assets/bpmn-font/css/bpmn-embedded.css';

const customModdle = {
  name: "CustomProps",
  uri: "http://custom",
  prefix: "custom",
  xml: {
    tagAlias: "lowerCase"
  },
  types: [
    {
      name: "CustomAttributes",
      extends: [
        "bpmn:BaseElement"
      ],
      properties: [
        {
          name: "bevel",
          isAttr: true,
          type: "Boolean"
        },
        {
          name: "shadow",
          isAttr: true,
          type: "Boolean"
        }
      ]
    }
  ]
};

const injectNamespaces = (xml: string) => {
  let newXml = xml;
  if (!newXml.includes('xmlns:custom=')) {
    newXml = newXml.replace('<bpmn:definitions', '<bpmn:definitions xmlns:custom="http://custom"');
  }
  if (!newXml.includes('xmlns:bioc=')) {
    newXml = newXml.replace('<bpmn:definitions', '<bpmn:definitions xmlns:bioc="http://bpmn.io/schema/bpmn/biocolor/1.0"');
  }
  if (!newXml.includes('xmlns:color=')) {
    newXml = newXml.replace('<bpmn:definitions', '<bpmn:definitions xmlns:color="http://www.omg.org/spec/BPMN/non-normative/color/1.0"');
  }
  return newXml;
};

const bpmnXML = injectNamespaces(`<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                  xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL"
                  xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI"
                  xmlns:dc="http://www.omg.org/spec/DD/20100524/DC"
                  xmlns:di="http://www.omg.org/spec/DD/20100524/DI"
                  id="Definitions_LightweightChangeProcess"
                  targetNamespace="http://example.com/changeprocess">

  <bpmn:process id="Lightweight_Change_Process" name="Lightweight Change Governance" isExecutable="false">

    <!-- Start Event -->
    <bpmn:startEvent id="StartEvent_ChangeSubmitted" name="Change Intake Submitted">
      <bpmn:outgoing>Flow1</bpmn:outgoing>
    </bpmn:startEvent>

    <!-- Tasks -->
    <bpmn:task id="Task_RegisterIntake" name="Register Intake &amp; Assign Change ID">
      <bpmn:incoming>Flow1</bpmn:incoming>
      <bpmn:outgoing>Flow2</bpmn:outgoing>
    </bpmn:task>

    <bpmn:task id="Task_ImpactScan" name="Conduct Impact Scan Workshop">
      <bpmn:incoming>Flow2</bpmn:incoming>
      <bpmn:outgoing>Flow3</bpmn:outgoing>
    </bpmn:task>

    <!-- Gateway: Architect Required -->
    <bpmn:exclusiveGateway id="Gateway_ArchitectRequired" name="Architect Required?">
      <bpmn:incoming>Flow3</bpmn:incoming>
      <bpmn:outgoing>Flow4_Yes</bpmn:outgoing>
      <bpmn:outgoing>Flow4_No</bpmn:outgoing>
    </bpmn:exclusiveGateway>

    <!-- Architect Check -->
    <bpmn:task id="Task_ArchitectCheck" name="Architectuur Check (if required)">
      <bpmn:incoming>Flow4_Yes</bpmn:incoming>
      <bpmn:outgoing>Flow5</bpmn:outgoing>
    </bpmn:task>

    <!-- Gateway: Impact Level -->
    <bpmn:exclusiveGateway id="Gateway_ImpactLevel" name="Determine Impact Level">
      <bpmn:incoming>Flow4_No</bpmn:incoming>
      <bpmn:incoming>Flow5</bpmn:incoming>
      <bpmn:outgoing>Flow6_Low</bpmn:outgoing>
      <bpmn:outgoing>Flow6_Medium</bpmn:outgoing>
      <bpmn:outgoing>Flow6_High</bpmn:outgoing>
    </bpmn:exclusiveGateway>

    <!-- Decision Tasks -->
    <bpmn:task id="Task_DomainDecision" name="Decision by Domain Lead">
      <bpmn:incoming>Flow6_Low</bpmn:incoming>
      <bpmn:outgoing>Flow7a</bpmn:outgoing>
    </bpmn:task>

    <bpmn:task id="Task_DomainArchitectDecision" name="Decision by Domain Lead + Architect">
      <bpmn:incoming>Flow6_Medium</bpmn:incoming>
      <bpmn:outgoing>Flow7b</bpmn:outgoing>
    </bpmn:task>

    <bpmn:task id="Task_BoardDecision" name="Decision by Architecture Board">
      <bpmn:incoming>Flow6_High</bpmn:incoming>
      <bpmn:outgoing>Flow7c</bpmn:outgoing>
    </bpmn:task>

    <!-- Project Start -->
    <bpmn:task id="Task_ProjectStartSet" name="Create Project Start Set">
      <bpmn:incoming>Flow7a</bpmn:incoming>
      <bpmn:incoming>Flow7b</bpmn:incoming>
      <bpmn:incoming>Flow7c</bpmn:incoming>
      <bpmn:outgoing>Flow8</bpmn:outgoing>
    </bpmn:task>

    <bpmn:task id="Task_Realisation" name="Realisation">
      <bpmn:incoming>Flow8</bpmn:incoming>
      <bpmn:outgoing>Flow9</bpmn:outgoing>
    </bpmn:task>

    <bpmn:task id="Task_GoLive" name="Go-Live &amp; Compliance Check">
      <bpmn:incoming>Flow9</bpmn:incoming>
      <bpmn:outgoing>Flow10</bpmn:outgoing>
    </bpmn:task>

    <bpmn:task id="Task_Evaluation" name="Post Implementation Evaluation">
      <bpmn:incoming>Flow10</bpmn:incoming>
      <bpmn:outgoing>Flow11</bpmn:outgoing>
    </bpmn:task>

    <!-- End Event -->
    <bpmn:endEvent id="EndEvent_ChangeCompleted" name="Change Completed">
      <bpmn:incoming>Flow11</bpmn:incoming>
    </bpmn:endEvent>

    <!-- Sequence Flows -->
    <bpmn:sequenceFlow id="Flow1" sourceRef="StartEvent_ChangeSubmitted" targetRef="Task_RegisterIntake"/>
    <bpmn:sequenceFlow id="Flow2" sourceRef="Task_RegisterIntake" targetRef="Task_ImpactScan"/>
    <bpmn:sequenceFlow id="Flow3" sourceRef="Task_ImpactScan" targetRef="Gateway_ArchitectRequired"/>

    <bpmn:sequenceFlow id="Flow4_Yes" sourceRef="Gateway_ArchitectRequired" targetRef="Task_ArchitectCheck">
      <bpmn:conditionExpression xsi:type="bpmn:tFormalExpression"><![CDATA[Architect Required]]></bpmn:conditionExpression>
    </bpmn:sequenceFlow>

    <bpmn:sequenceFlow id="Flow4_No" sourceRef="Gateway_ArchitectRequired" targetRef="Gateway_ImpactLevel">
      <bpmn:conditionExpression xsi:type="bpmn:tFormalExpression"><![CDATA[No Architect Required]]></bpmn:conditionExpression>
    </bpmn:sequenceFlow>

    <bpmn:sequenceFlow id="Flow5" sourceRef="Task_ArchitectCheck" targetRef="Gateway_ImpactLevel"/>

    <bpmn:sequenceFlow id="Flow6_Low" sourceRef="Gateway_ImpactLevel" targetRef="Task_DomainDecision">
      <bpmn:conditionExpression xsi:type="bpmn:tFormalExpression"><![CDATA[Low]]></bpmn:conditionExpression>
    </bpmn:sequenceFlow>

    <bpmn:sequenceFlow id="Flow6_Medium" sourceRef="Gateway_ImpactLevel" targetRef="Task_DomainArchitectDecision">
      <bpmn:conditionExpression xsi:type="bpmn:tFormalExpression"><![CDATA[Medium]]></bpmn:conditionExpression>
    </bpmn:sequenceFlow>

    <bpmn:sequenceFlow id="Flow6_High" sourceRef="Gateway_ImpactLevel" targetRef="Task_BoardDecision">
      <bpmn:conditionExpression xsi:type="bpmn:tFormalExpression"><![CDATA[High]]></bpmn:conditionExpression>
    </bpmn:sequenceFlow>

    <bpmn:sequenceFlow id="Flow7a" sourceRef="Task_DomainDecision" targetRef="Task_ProjectStartSet"/>
    <bpmn:sequenceFlow id="Flow7b" sourceRef="Task_DomainArchitectDecision" targetRef="Task_ProjectStartSet"/>
    <bpmn:sequenceFlow id="Flow7c" sourceRef="Task_BoardDecision" targetRef="Task_ProjectStartSet"/>

    <bpmn:sequenceFlow id="Flow8" sourceRef="Task_ProjectStartSet" targetRef="Task_Realisation"/>
    <bpmn:sequenceFlow id="Flow9" sourceRef="Task_Realisation" targetRef="Task_GoLive"/>
    <bpmn:sequenceFlow id="Flow10" sourceRef="Task_GoLive" targetRef="Task_Evaluation"/>
    <bpmn:sequenceFlow id="Flow11" sourceRef="Task_Evaluation" targetRef="EndEvent_ChangeCompleted"/>

  </bpmn:process>
</bpmn:definitions>`);

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'model' | 'xml'>('model');
  const [xmlContent, setXmlContent] = useState<string>(() => localStorage.getItem('lastBpmnContent') || '');
  const [fileName, setFileName] = useState<string>(() => localStorage.getItem('lastBpmnFileName') || 'Proces.bpmn');
  const [contextMenu, setContextMenu] = useState<{x: number, y: number, element: any} | null>(null);

  useEffect(() => {
    const handleClick = () => setContextMenu(null);
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    const initializeViewer = async () => {
      try {
        setLoading(true);
        setError(null);

        // 1. Generate layout for the BPMN XML (since it lacks DI info)
        let initialXml = xmlContent || bpmnXML;
        try {
          if (!initialXml.includes('BPMNDiagram')) {
            initialXml = await layoutProcess(initialXml);
          }
        } catch (e) {
          console.warn('Failed to layout saved XML, falling back to default', e);
          initialXml = bpmnXML;
          if (!initialXml.includes('BPMNDiagram')) {
            initialXml = await layoutProcess(initialXml);
          }
        }
        initialXml = injectNamespaces(initialXml);
        setXmlContent(initialXml);

        // 2. Initialize the viewer
        if (!viewerRef.current) {
          viewerRef.current = new BpmnModeler({
            container: containerRef.current,
            moddleExtensions: {
              custom: customModdle
            }
          });

          const eventBus = viewerRef.current.get('eventBus');
          
          eventBus.on('element.contextmenu', 10000, (e: any) => {
            e.originalEvent.preventDefault();
            setContextMenu({
              x: e.originalEvent.clientX,
              y: e.originalEvent.clientY,
              element: e.element
            });
          });

          const applyCustomMarkers = (e: any) => {
            const { element } = e;
            if (!element.businessObject) return;
            const canvas = viewerRef.current.get('canvas');
            const bo = element.businessObject;
            
            if (bo.get('custom:shadow')) {
              canvas.addMarker(element.id, 'custom-shadow');
            } else {
              canvas.removeMarker(element.id, 'custom-shadow');
            }
            
            if (bo.get('custom:bevel')) {
              canvas.addMarker(element.id, 'custom-bevel');
            } else {
              canvas.removeMarker(element.id, 'custom-bevel');
            }
          };

          eventBus.on(['shape.added', 'shape.changed'], applyCustomMarkers);
        }

        // 3. Import the layouted XML
        try {
          await viewerRef.current.importXML(initialXml);
        } catch (err) {
          console.warn('Failed to import saved XML, falling back to default', err);
          let fallbackXml = bpmnXML;
          if (!fallbackXml.includes('BPMNDiagram')) {
            fallbackXml = await layoutProcess(fallbackXml);
          }
          fallbackXml = injectNamespaces(fallbackXml);
          setXmlContent(fallbackXml);
          await viewerRef.current.importXML(fallbackXml);
          localStorage.removeItem('lastBpmnContent');
        }
        
        // 4. Fit viewport after a short delay to ensure container has dimensions
        setTimeout(() => {
          if (viewerRef.current) {
            try {
              const canvas = viewerRef.current.get('canvas');
              canvas.zoom('fit-viewport');
            } catch (e) {
              console.warn('Could not fit viewport automatically', e);
            }
          }
        }, 100);
        
      } catch (err: any) {
        console.error('Failed to render BPMN:', err);
        setError(err.message || 'Failed to render BPMN diagram');
      } finally {
        setLoading(false);
      }
    };

    initializeViewer();

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, []);

  const handleZoomIn = () => {
    if (viewerRef.current) {
      viewerRef.current.get('zoomScroll').stepZoom(1);
    }
  };

  const handleZoomOut = () => {
    if (viewerRef.current) {
      viewerRef.current.get('zoomScroll').stepZoom(-1);
    }
  };

  const handleFitViewport = () => {
    if (viewerRef.current) {
      try {
        viewerRef.current.get('canvas').zoom('fit-viewport');
      } catch (e) {
        console.warn('Could not fit viewport', e);
      }
    }
  };

  const handleTabChange = async (tab: 'model' | 'xml') => {
    if (tab === 'xml') {
      if (viewerRef.current) {
        try {
          const { xml } = await viewerRef.current.saveXML({ format: true });
          setXmlContent(injectNamespaces(xml));
        } catch (err) {
          console.error('Failed to save XML', err);
        }
      }
    } else {
      if (viewerRef.current && xmlContent) {
        try {
          setLoading(true);
          let xmlToImport = xmlContent;
          if (!xmlContent.includes('BPMNDiagram')) {
            try {
              xmlToImport = await layoutProcess(xmlContent);
            } catch (e) {
              console.warn('Failed to layout XML, using original', e);
            }
          }
          xmlToImport = injectNamespaces(xmlToImport);
          setXmlContent(xmlToImport);
          await viewerRef.current.importXML(xmlToImport);
          
          setTimeout(() => {
            if (viewerRef.current) {
              try {
                viewerRef.current.get('canvas').zoom('fit-viewport');
              } catch (e) {
                // ignore
              }
            }
          }, 100);
        } catch (err) {
          console.error('Failed to import XML', err);
          setError('Failed to import XML. Please check the syntax.');
        } finally {
          setLoading(false);
        }
      }
    }
    setActiveTab(tab);
  };

  const handleSave = async () => {
    try {
      let xmlToSave = xmlContent;
      if (activeTab === 'model' && viewerRef.current) {
        const { xml } = await viewerRef.current.saveXML({ format: true });
        xmlToSave = xml;
      }
      
      xmlToSave = injectNamespaces(xmlToSave);
      
      // Save to local storage
      localStorage.setItem('lastBpmnContent', xmlToSave);
      localStorage.setItem('lastBpmnFileName', fileName);
      
      // Try using the modern File System Access API
      if ('showSaveFilePicker' in window) {
        try {
          const handle = await (window as any).showSaveFilePicker({
            suggestedName: fileName,
            types: [{
              description: 'BPMN 2.0 XML',
              accept: { 'application/bpmn20-xml': ['.bpmn', '.xml'] },
            }],
          });
          const writable = await handle.createWritable();
          await writable.write(xmlToSave);
          await writable.close();
          
          setFileName(handle.name);
          localStorage.setItem('lastBpmnFileName', handle.name);
          return;
        } catch (err: any) {
          if (err.name === 'AbortError') return; // User cancelled
          console.warn('File System API failed, falling back to download', err);
        }
      }
      
      // Fallback to traditional download
      const blob = new Blob([xmlToSave], { type: 'application/bpmn20-xml;charset=UTF-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName || 'Proces.bpmn';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to save model', err);
      setError('Failed to save model.');
    }
  };

  const handleCreateImg = async () => {
    if (!viewerRef.current || activeTab !== 'model') return;
    
    try {
      let { svg } = await viewerRef.current.saveSVG();
      
      // Inject classes directly into the SVG string since saveSVG strips markers
      const elementRegistry = viewerRef.current.get('elementRegistry');
      const elements = elementRegistry.getAll();
      
      elements.forEach((el: any) => {
        if (el.businessObject) {
          const hasShadow = el.businessObject.get('custom:shadow');
          const hasBevel = el.businessObject.get('custom:bevel');
          
          if (hasShadow || hasBevel) {
            const regex = new RegExp(`(<g[^>]*data-element-id="${el.id}"[^>]*>)`, 'g');
            let classes = '';
            if (hasShadow) classes += ' custom-shadow';
            if (hasBevel) classes += ' custom-bevel';
            
            svg = svg.replace(regex, (match) => {
              if (match.includes('class="')) {
                return match.replace('class="', `class="${classes.trim()} `);
              } else {
                return match.replace('<g', `<g class="${classes.trim()}"`);
              }
            });
          }
        }
      });
      
      // Inject our custom CSS styles into the SVG so the effects are preserved
      const styleTag = `
        <style>
          .custom-shadow .djs-visual { filter: drop-shadow(3px 3px 3px rgba(0, 0, 0, 0.4)); }
          .custom-bevel .djs-visual { filter: drop-shadow(-2px -2px 2px rgba(255, 255, 255, 0.9)) drop-shadow(2px 2px 3px rgba(0, 0, 0, 0.3)); }
          .custom-shadow.custom-bevel .djs-visual { filter: drop-shadow(-2px -2px 2px rgba(255, 255, 255, 0.9)) drop-shadow(4px 4px 5px rgba(0, 0, 0, 0.5)); }
        </style>
      `;
      const modifiedSvg = svg.replace(/<svg([^>]*)>/, `<svg$1>${styleTag}`);
      
      // Use a data URI instead of a blob URL to ensure it works across different origins/tabs
      const svgDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(modifiedSvg)}`;
      
      try {
        const newTab = window.open();
        if (newTab) {
          newTab.document.write(`
            <html>
              <head><title>${fileName.replace('.bpmn', '')} - Image</title></head>
              <body style="margin: 0; display: flex; justify-content: center; align-items: center; background: #e5e7eb; min-height: 100vh;">
                <img src="${svgDataUrl}" style="max-width: 100%; height: auto; background: white; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); padding: 20px;" />
              </body>
            </html>
          `);
          newTab.document.close();
        } else {
          throw new Error('Popup blocked');
        }
      } catch (e) {
        // Fallback to download if popup is blocked (common in iframes)
        const link = document.createElement('a');
        link.href = svgDataUrl;
        link.download = fileName.replace('.bpmn', '.svg');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch (err) {
      console.error('Failed to create image', err);
      setError('Failed to create image.');
    }
  };

  const processFile = async (file: File) => {
    setFileName(file.name);
    
    try {
      const xml = await file.text();
      let finalXml = xml;
      
      // Auto-layout the imported XML ONLY if it lacks DI info
      if (!xml.includes('BPMNDiagram')) {
        setLoading(true);
        try {
          finalXml = await layoutProcess(xml);
        } catch (e) {
          console.warn('Failed to layout imported XML, using original', e);
        }
      }
      
      finalXml = injectNamespaces(finalXml);
      setXmlContent(finalXml);
      
      // Save to local storage
      localStorage.setItem('lastBpmnContent', finalXml);
      localStorage.setItem('lastBpmnFileName', file.name);
      
      if (activeTab === 'model' && viewerRef.current) {
        setLoading(true);
        await viewerRef.current.importXML(finalXml);
        
        setTimeout(() => {
          if (viewerRef.current) {
            try {
              viewerRef.current.get('canvas').zoom('fit-viewport');
            } catch (e) {
              // ignore
            }
          }
        }, 100);
      }
      setError(null);
    } catch (err) {
      console.error('Failed to load model', err);
      setError('Failed to load model. Ensure it is a valid BPMN 2.0 XML file.');
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = async () => {
    // Try using the modern File System Access API
    if ('showOpenFilePicker' in window) {
      try {
        const [fileHandle] = await (window as any).showOpenFilePicker({
          types: [{
            description: 'BPMN 2.0 XML',
            accept: { 'application/bpmn20-xml': ['.bpmn', '.xml'] },
          }],
        });
        const file = await fileHandle.getFile();
        await processFile(file);
        return;
      } catch (err: any) {
        if (err.name === 'AbortError') return; // User cancelled
        console.warn('File System API failed, falling back to input', err);
      }
    }
    
    // Fallback to traditional file input
    fileInputRef.current?.click();
  };

  const handleFallbackLoad = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    processFile(file);
    
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const setColor = (fill: string, stroke: string) => {
    if (!contextMenu || !viewerRef.current) return;
    const modeling = viewerRef.current.get('modeling');
    modeling.setColor([contextMenu.element], { fill, stroke });
    setContextMenu(null);
  };

  const toggleProperty = (prop: string) => {
    if (!contextMenu || !viewerRef.current) return;
    const modeling = viewerRef.current.get('modeling');
    const bo = contextMenu.element.businessObject;
    const currentValue = bo.get(prop);
    modeling.updateProperties(contextMenu.element, {
      [prop]: !currentValue
    });
    setContextMenu({ ...contextMenu });
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-sans">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm z-10">
        <div className="flex flex-col">
          <input
            type="text"
            value={fileName}
            onChange={(e) => setFileName(e.target.value)}
            className="text-xl font-semibold text-gray-900 bg-transparent border-b border-transparent hover:border-gray-300 focus:border-indigo-500 focus:outline-none transition-colors px-1 -ml-1 w-64"
            placeholder="Enter file name"
          />
          <p className="text-sm text-gray-500 mt-1 px-1">BPMN 2.0 Process Modeler</p>
        </div>
        
        <div className="flex bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => handleTabChange('model')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'model' 
                ? 'bg-white text-indigo-600 shadow-sm' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <LayoutTemplate size={16} />
            Model
          </button>
          <button
            onClick={() => handleTabChange('xml')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'xml' 
                ? 'bg-white text-indigo-600 shadow-sm' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Code size={16} />
            XML
          </button>
        </div>

        <div className="flex items-center gap-2">
          <input 
            type="file" 
            accept=".bpmn,.xml" 
            className="hidden" 
            ref={fileInputRef}
            onChange={handleFallbackLoad}
          />
          <button 
            onClick={handleOpen}
            className="flex items-center gap-2 px-3 py-2 text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors"
            title="Open Model"
          >
            <FolderOpen size={18} />
            <span className="text-sm font-medium">Open</span>
          </button>
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-3 py-2 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-md transition-colors"
            title="Save Model"
          >
            <Save size={18} />
            <span className="text-sm font-medium">Save</span>
          </button>
          <button 
            onClick={handleCreateImg}
            disabled={activeTab !== 'model'}
            className="flex items-center gap-2 px-3 py-2 text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Create SVG Image"
          >
            <ImageIcon size={18} />
            <span className="text-sm font-medium">Export SVG</span>
          </button>
          <div className="w-px h-6 bg-gray-300 mx-1"></div>
          <button 
            onClick={handleZoomOut}
            disabled={activeTab !== 'model'}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Zoom Out"
          >
            <ZoomOut size={20} />
          </button>
          <button 
            onClick={handleZoomIn}
            disabled={activeTab !== 'model'}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Zoom In"
          >
            <ZoomIn size={20} />
          </button>
          <div className="w-px h-6 bg-gray-300 mx-1"></div>
          <button 
            onClick={handleFitViewport}
            disabled={activeTab !== 'model'}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Fit to Screen"
          >
            <Maximize size={20} />
          </button>
        </div>
      </header>
      
      <main className="flex-1 relative overflow-hidden bg-white">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/80 z-20">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="mt-4 text-gray-600 font-medium">Auto-layouting and rendering BPMN...</p>
            </div>
          </div>
        )}
        
        {error && (
          <div className="absolute inset-0 flex items-center justify-center p-6 z-20">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-lg text-center">
              <h3 className="text-red-800 font-semibold text-lg mb-2">Rendering Error</h3>
              <p className="text-red-600">{error}</p>
            </div>
          </div>
        )}
        
        <div 
          ref={containerRef} 
          className={`w-full h-full absolute inset-0 ${activeTab === 'model' ? 'block' : 'hidden'}`}
        />

        {activeTab === 'xml' && (
          <div className="absolute inset-0 p-4 bg-gray-50">
            <textarea
              value={xmlContent}
              onChange={(e) => setXmlContent(e.target.value)}
              className="w-full h-full p-4 font-mono text-sm bg-white border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none"
              spellCheck="false"
            />
          </div>
        )}

        {contextMenu && (
          <div 
            className="fixed z-50 bg-white rounded-lg shadow-xl border border-gray-200 p-4 w-56"
            style={{ top: contextMenu.y, left: contextMenu.x }}
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className="text-xs font-semibold text-gray-500 uppercase mb-3">Element Style</h4>
            
            <div className="mb-4">
              <p className="text-sm text-gray-700 mb-2">Color</p>
              <div className="flex gap-2 flex-wrap">
                <button onClick={() => setColor('#ffffff', '#000000')} className="w-6 h-6 rounded border border-gray-300 bg-white hover:ring-2 ring-offset-1 ring-gray-400" title="Default" />
                <button onClick={() => setColor('#ffcdd2', '#e53935')} className="w-6 h-6 rounded border border-red-300 bg-red-100 hover:ring-2 ring-offset-1 ring-red-400" title="Red" />
                <button onClick={() => setColor('#c8e6c9', '#43a047')} className="w-6 h-6 rounded border border-green-300 bg-green-100 hover:ring-2 ring-offset-1 ring-green-400" title="Green" />
                <button onClick={() => setColor('#bbdefb', '#1e88e5')} className="w-6 h-6 rounded border border-blue-300 bg-blue-100 hover:ring-2 ring-offset-1 ring-blue-400" title="Blue" />
                <button onClick={() => setColor('#ffe0b2', '#fb8c00')} className="w-6 h-6 rounded border border-orange-300 bg-orange-100 hover:ring-2 ring-offset-1 ring-orange-400" title="Orange" />
                <button onClick={() => setColor('#e1bee7', '#8e24aa')} className="w-6 h-6 rounded border border-purple-300 bg-purple-100 hover:ring-2 ring-offset-1 ring-purple-400" title="Purple" />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={!!contextMenu.element.businessObject.get('custom:shadow')}
                  onChange={() => toggleProperty('custom:shadow')}
                  className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                />
                Drop Shadow
              </label>
              <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={!!contextMenu.element.businessObject.get('custom:bevel')}
                  onChange={() => toggleProperty('custom:bevel')}
                  className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                />
                Bevel Effect
              </label>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
