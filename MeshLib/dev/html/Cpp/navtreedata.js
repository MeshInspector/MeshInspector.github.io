/*
 @licstart  The following is the entire license notice for the JavaScript code in this file.

 The MIT License (MIT)

 Copyright (C) 1997-2020 by Dimitri van Heesch

 Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 and associated documentation files (the "Software"), to deal in the Software without restriction,
 including without limitation the rights to use, copy, modify, merge, publish, distribute,
 sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all copies or
 substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 @licend  The above is the entire license notice for the JavaScript code in this file
*/
var NAVTREE =
[
  [ "MeshLib C++ Docs", "index.html", [
    [ "About", "../index.html", null ],
    [ "Live Demo", "^https://demo.meshlib.io/", null ],
    [ "Getting Started", "../InstallationGuide.html", [
      [ "Python", "../MeshLibPythonSetupGuide.html", null ],
      [ "C++", "../MeshLibCppSetupGuide.html", null ],
      [ "C#", "../MeshLibCSharpSetupGuide.html", null ],
      [ "C", "../MeshLibCSetupGuide.html", null ],
      [ "JavaScript", "../MeshLibJsSetupGuide.html", null ],
      [ "Rust", "../MeshLibRustSetupGuide.html", null ],
      [ "Java", "../MeshLibJavaSetupGuide.html", null ],
      [ "CMake", "../MeshLibCmakeSetupGuide.html", null ]
    ] ],
    [ "License", "../License.html", null ],
    [ "How to cite", "../Citation.html", null ],
    [ "Tutorials", "../Tutorials.html", [
      [ "Create First Plugin using C++", "../FirstPluginTutorial.html", null ],
      [ "Support Generator Tool using C++", "../SupportGeneratorTutorial.html", null ]
    ] ],
    [ "Examples", "../Examples.html", [
      [ "C++ Application Based on MeshLib", "../Examples.html#CppApplication", [
        [ "Application Based on MeshLib", "../BasedApplication.html", null ]
      ] ],
      [ "General Samples", "../Examples.html#GeneralExamples", [
        [ "Mesh Load and Save", "../ExampleMeshLoadSave.html", null ],
        [ "Export Raw Triangles", "../ExampleMeshExport.html", null ],
        [ "Mesh Modification", "../ExampleMeshModification.html", null ],
        [ "Mesh Boolean", "../ExampleMeshBoolean.html", null ],
        [ "Mesh Decimate", "../ExampleMeshDecimate.html", null ],
        [ "Mesh Offset", "../ExampleMeshOffset.html", null ],
        [ "Mesh Weighted Offset", "../ExampleMeshOffsetWeighted.html", null ],
        [ "Mesh Fill Hole", "../ExampleMeshFillHole.html", null ],
        [ "Mesh Stitch Holes", "../ExampleMeshStitchHole.html", null ],
        [ "Mesh Fix Degeneracies", "../ExampleMeshFixDegeneracies.html", null ],
        [ "Signed Distance", "../ExampleSignedDistance.html", null ],
        [ "Signed Distance Point To Mesh", "../ExampleSignedDistancePointToMesh.html", null ],
        [ "Signed Distances", "../ExampleSignedDistances.html", null ],
        [ "Global Registration", "../ExampleGlobalRegistration.html", null ],
        [ "Mesh ICP", "../ExampleMeshICP.html", null ],
        [ "Mesh Extrude", "../ExampleMeshExtrude.html", null ],
        [ "Mesh Free Form Deformation", "../ExampleFreeForm.html", null ],
        [ "Mesh Laplacian Deformation", "../ExampleLaplacian.html", null ],
        [ "Mesh Denoise", "../ExampleNoiseDenoise.html", null ],
        [ "Triangulation", "../ExampleTriangulation.html", null ],
        [ "Points to Mesh", "../ExamplePointsToMesh.html", null ],
        [ "Contour Triangulation", "../ExampleContourTriangulation.html", null ],
        [ "Terrain Triangulation", "../ExampleTerrainTriangulation.html", null ],
        [ "Fusion", "../ExampleFusion.html", null ],
        [ "Text to Mesh", "../ExampleMeshFromText.html", null ]
      ] ],
      [ "Collisions", "../Examples.html#Collisions", [
        [ "Detect Collisions", "../ExampleDetectCollisions.html", null ],
        [ "Detect Collisions Precise", "../ExampleDetectCollisionsPrecise.html", null ],
        [ "Detect Self-Intersections", "../ExampleDetectSelfIntersections.html", null ]
      ] ],
      [ "Python Specific Samples", "../Examples.html#PythonSpecificExamples", [
        [ "Viewer", "../ExampleViewer.html", null ],
        [ "Volume Rendering", "../ExampleViewerVolumeRender.html", null ],
        [ "Plotly Visualization", "../ExamplePlotly.html", null ],
        [ "Using Numpy", "../ExampleNumpy.html", null ],
        [ "Numpy Triangulation", "../ExampleNumpyTriangulation.html", null ],
        [ "Offset with Cuda", "../ExampleCudaOffset.html", null ],
        [ "Open Dicom Files", "../ExampleDicomFiles.html", null ]
      ] ]
    ] ],
    [ "Switching from Other Libraries", "../SwitchingFromOtherLibraries.html", null ],
    [ "Package Overview", "../PackageOverview.html", [
      [ "Repository Structure", "../RepositoryStructure.html", null ],
      [ "File Format Support", "../FileFormatSupport.html", null ],
      [ "Mesh Structure", "../MeshStructureOverview.html", null ],
      [ "Basic Math Types", "../BasicMathTypesOverview.html", null ],
      [ "Float vs Double", "../FloatVSDouble.html", null ],
      [ "Data Model Class Hierarchy", "../DataModel.html", null ],
      [ "Spaces and Transformations", "../SpacesHelp.html", null ],
      [ "How to use С++ Example Plugin", "../ExamplePluginOverview.html", null ],
      [ "State Plugins Overview", "../StatePluginsHelp.html", null ],
      [ "How to Add Plugin", "../HowtoAddPluginOverview.html", null ],
      [ "How to Connect a 3D Scanner", "../ScannerBackendGuide.html", null ],
      [ "Internationalization Guide", "../I18nGuide.html", null ]
    ] ],
    [ "API", "../APIPage.html", [
      [ "C++", "APICppPage.html", [
        [ "Topics", "topics.html", "topics" ],
        [ "Namespace List", "namespaces.html", [
          [ "Namespace List", "namespaces.html", "namespaces_dup" ],
          [ "Namespace Members", "namespacemembers.html", [
            [ "All", "namespacemembers.html", "namespacemembers_dup" ],
            [ "Functions", "namespacemembers_func.html", "namespacemembers_func" ],
            [ "Variables", "namespacemembers_vars.html", null ],
            [ "Typedefs", "namespacemembers_type.html", "namespacemembers_type" ],
            [ "Enumerations", "namespacemembers_enum.html", null ],
            [ "Enumerator", "namespacemembers_eval.html", null ]
          ] ]
        ] ],
        [ "Class List", "annotated.html", [
          [ "Class List", "annotated.html", "annotated_dup" ],
          [ "Class Index", "classes.html", null ],
          [ "Class Hierarchy", "hierarchy.html", "hierarchy" ],
          [ "Class Members", "functions.html", [
            [ "All", "functions.html", "functions_dup" ],
            [ "Functions", "functions_func.html", "functions_func" ],
            [ "Variables", "functions_vars.html", "functions_vars" ],
            [ "Typedefs", "functions_type.html", "functions_type" ],
            [ "Enumerations", "functions_enum.html", null ],
            [ "Enumerator", "functions_eval.html", null ],
            [ "Related Symbols", "functions_rela.html", "functions_rela" ]
          ] ]
        ] ],
        [ "File List", "files.html", [
          [ "File List", "files.html", "files_dup" ],
          [ "File Members", "globals.html", [
            [ "All", "globals.html", null ],
            [ "Functions", "globals_func.html", null ],
            [ "Typedefs", "globals_type.html", null ],
            [ "Enumerations", "globals_enum.html", null ],
            [ "Enumerator", "globals_eval.html", null ],
            [ "Macros", "globals_defs.html", null ]
          ] ]
        ] ]
      ] ],
      [ "Python", "../Py/APIPyPage.html", null ],
      [ "C", "../C/APICPage.html", null ],
      [ "C#", "../Csharp/APICsharpPage.html", null ],
      [ "JavaScript", "../Js/APIJsPage.html", null ],
      [ "Rust", "../Rust/APIRustPage.html", null ],
      [ "Java", "../Java/APIJavaPage.html", null ]
    ] ],
    [ "Third-Party Dependencies", "../ThirdParty.html", null ]
  ] ]
];

var NAVTREEINDEX =
[
"../APIPage.html",
"MRClipboard_8h_source.html",
"MRFrameCounter_8h_source.html",
"MRMacros_8h.html#acaebd39479bb9677a7e966765a052de4",
"MRObjectMeshHolder_8h_source.html",
"MRRenderClickableRect_8h.html",
"MRTelemetry_8h.html",
"classMR_1_1AABBTree.html#a6ac7dadcca6fb1a94c0f08d8f858938f",
"classMR_1_1ChangeMeshUVCoordsAction.html#aa8f2ca30bbf02500362d5bc387ecbcf8",
"classMR_1_1FastInt.html",
"classMR_1_1MeshOnVoxelsT.html#a11e86fffc23f0249974ea8afce2f6a52",
"classMR_1_1PointAccumulator.html#a629602337391d01befbec1b5ee3fa00c",
"classMR_1_1RenderNameObject.html",
"classMR_1_1TypedBitSet.html#a68171098d647c6f4bce72bdded8ed1e2",
"classMR_1_1VisualObject.html#a9b8b6765c96451bc5ff4518f62dd3213",
"globals.html",
"group__BasicGroup.html#gae44ca60e47ff70a1a8dd261447c8175c",
"group__FillHoleGroup.html#ga334e0a0d309a569265caf591d1a78324",
"group__GeneralGroup.html#ga0568cc66101d05347d62733b8e9e6e1a",
"group__GeneralGroup.html#ga0c165bcc8653a7af45f1680f2ed83811",
"group__GeneralGroup.html#ga1234a4f577e760334131d6161b7c68ca",
"group__GeneralGroup.html#ga19250559074367ec9c94fb269e4edbf0",
"group__GeneralGroup.html#ga1f8072d5242c289b8aa4c442285102e2",
"group__GeneralGroup.html#ga25f03c394752ed95a6eb71db98714312",
"group__GeneralGroup.html#ga2ce02d5c6f811849926b7409f892983f",
"group__GeneralGroup.html#ga3308f483e4f277a4dbe6cc2514d3450d",
"group__GeneralGroup.html#ga39f7611697c3b8dca64336b3cc48a7cc",
"group__GeneralGroup.html#ga401802bd4a4ed3a745fe35920b213cb5",
"group__GeneralGroup.html#ga46b55b474c21ce6047ee165c8543e568",
"group__GeneralGroup.html#ga4d7767889be907087117c4ee9fd0789d",
"group__GeneralGroup.html#ga540414cc7fb82e34d5a10d971449fc9d",
"group__GeneralGroup.html#ga5aee9f717d3d2a2a5c895883a3926f91",
"group__GeneralGroup.html#ga61b3b53e478f087679a2177013f202a7",
"group__GeneralGroup.html#ga68c8c9caa070992eb8b7ac550d12cae9",
"group__GeneralGroup.html#ga7007f9dc72990e7a1bc19d3f816ef219",
"group__GeneralGroup.html#ga76529b64a8e1e3a92ddf4c3d7b1d3e85",
"group__GeneralGroup.html#ga7c6a542eabe69884f78ec5044ab1df50",
"group__GeneralGroup.html#ga834649aad5bbd6ae1247ffa8a4afecce",
"group__GeneralGroup.html#ga89bead284bc8be429fec5a0a89956ffd",
"group__GeneralGroup.html#ga906dad96be45296968b4f3565bd97a85",
"group__GeneralGroup.html#ga97a437675447882da60c694f40cc9e56",
"group__GeneralGroup.html#ga9e1c48f420c1514b02967cc0d7ef9331",
"group__GeneralGroup.html#gaa4b88892db60bc9b8396dc446524f02e",
"group__GeneralGroup.html#gaab7fc1ff330a8a3945824279673d2311",
"group__GeneralGroup.html#gab1ed86ede6d5b6c5be5ed47055c9ee11",
"group__GeneralGroup.html#gab87329f332e5428c0f493fbd21be1622",
"group__GeneralGroup.html#gabf4aff33ab299120189d8fe0bf49ae8a",
"group__GeneralGroup.html#gac65c37e27766cd612f9f5c957df76238",
"group__GeneralGroup.html#gaccfa4d95ab6fdfea5313e29cf32417bd",
"group__GeneralGroup.html#gad39830e427a6b30fbd800ad366bd89f4",
"group__GeneralGroup.html#gada2b50e2318e59c2eacdf962114ab3ce",
"group__GeneralGroup.html#gae0f862cb58c64e35b3da4f2f0698f466",
"group__GeneralGroup.html#gae7a96edadae63c78192e0f1f6b1f9db9",
"group__GeneralGroup.html#gaee831a6c2f2b17b6a98e6005354a7691",
"group__GeneralGroup.html#gaf562f5c38989a107a4b160789b9133ab",
"group__GeneralGroup.html#gafc0b8391f6d7cff0770e87055906cf2c",
"group__GeneralGroup.html#gga0467e77cf6f92e5f94c8d1d75eef8a76aaa627340f0a738168c8e4407d68785f0",
"group__GeneralGroup.html#gga370683fe5e745d7ea982e94c2ae476dca93fe1f7c5ca2e09af063aca96d0625cc",
"group__GeneralGroup.html#ggaba42ec493818f2de36d60f069b34cee4a2660064e68655415da2628c2ae2f7592",
"group__GeneralGroup.html#ggafb3badbeb3302b38006c0c0bb407057bae93f994f01c537c4e2f7d8528c3eb5e9",
"group__MeshAlgorithmGroup.html#gab7d2c48bfaa0dc31cdbf3e73901a79b4",
"group__PointCloudGroup.html#ga7b87c280e97b75790cecec7202b03c73",
"group__SurfacePathSubgroup.html#ga247c6724333aeb5383dc5cd8c2344494",
"namespaceMR.html#a4c95ee49f1806c7573241fe7617401c9",
"namespaceMR_1_1MeshLoad.html#a78e3652043b5c14b69d5b91e83061f81",
"namespaceMR_1_1VoxelsLoad.html",
"structImGui_1_1SavedWindowPosParams.html#a9d92babd36fa8c3689b01e4759f1c777",
"structMR_1_1ContoursDistanceMapOptions.html#ab4eb6c6f113595f62886ed7e689760ae",
"structMR_1_1FillingSurface_1_1CellularSurface_1_1Params.html#acd5082006dfa5e0b7e6e227b7080c69f",
"structMR_1_1ImGuiMeasurementIndicators_1_1Params.html#a703f1cacbe40720cc5c75886cf2d20e3",
"structMR_1_1Laplacian_1_1Attractor.html",
"structMR_1_1Mesh.html#ac05aec705a09ff41edd35394ade19c16",
"structMR_1_1OneMeshContours.html",
"structMR_1_1PythonViewer_1_1UiValueString.html#a51a27d411d84d5fef078e7db85c6f43b",
"structMR_1_1SurfaceManipulationWidget_1_1PickedVertData.html",
"structMR_1_1UI_1_1TestEngine_1_1detail_1_1BoundedValue.html#a6d87be1e6ad27cb40fc167743a714714",
"structWasm_1_1TypedArrayName_3_01uint8__t_01_4.html"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';