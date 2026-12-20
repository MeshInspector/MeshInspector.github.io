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
"group__GeneralGroup.html#ga2602b79cd912cfb7b2f45b1b00ac3423",
"group__GeneralGroup.html#ga2cf1d840779aa0c63f819f6e05a26f5b",
"group__GeneralGroup.html#ga330cc38296885d29be925e2ab7d97eef",
"group__GeneralGroup.html#ga39fd49331c460c5a968a62a2140d2990",
"group__GeneralGroup.html#ga4026047e5b2606e85f6b474de3b015e3",
"group__GeneralGroup.html#ga46bdc412f995f806c9a1cbb17969eb3a",
"group__GeneralGroup.html#ga4d79ee45f0088d8ef788b1d7dabc72a6",
"group__GeneralGroup.html#ga54078c8d4e2a3473d6e15a932c107cd4",
"group__GeneralGroup.html#ga5af2323fdea7a481a60381fa74026462",
"group__GeneralGroup.html#ga61baa844efa1ebb8a509db54e7fa814c",
"group__GeneralGroup.html#ga68cf9c6f2db9cf657f558afd9216a48b",
"group__GeneralGroup.html#ga70080e512ec307c18c74a4e0972952fb",
"group__GeneralGroup.html#ga7664329c16a19590708d5686044a648a",
"group__GeneralGroup.html#ga7c843d95baaaeb4979c70aecb08e6370",
"group__GeneralGroup.html#ga834d4370af921a7bc3c36d95b47f25d5",
"group__GeneralGroup.html#ga89ce25c6f6b3805955c04f054a2fb0a7",
"group__GeneralGroup.html#ga907d92df55bd4c1c24eb99b0ac884d77",
"group__GeneralGroup.html#ga97b66824787d4e3a2921761974cca10d",
"group__GeneralGroup.html#ga9e2ba9e700272218ca9e32d120764465",
"group__GeneralGroup.html#gaa4c32f36330a9f8ba2d5a660c4cc6ee2",
"group__GeneralGroup.html#gaab93552e7eebe44e491516f869612460",
"group__GeneralGroup.html#gab1fc1b5e85ebdd6e6737c7e8301d6239",
"group__GeneralGroup.html#gab8a336bd7f4d118f0875b242298c3f68",
"group__GeneralGroup.html#gabf4ee009f08992fff0aadc8ee8e79daa",
"group__GeneralGroup.html#gac676c6482bdbd381c6a69ec47774f8eb",
"group__GeneralGroup.html#gacd151f3c2558f8dc870aa2172d32a00e",
"group__GeneralGroup.html#gad3a38eb65db7e1c0b80715ca70e92e5c",
"group__GeneralGroup.html#gada3dc6fefe89d1d4909cbf31a7aae2ce",
"group__GeneralGroup.html#gae11e0573781455904bb818493c2ad69d",
"group__GeneralGroup.html#gae7bf4b83e9394a02bc7fc1b6f0636330",
"group__GeneralGroup.html#gaee9a5a30ffb7f9f758de6307f4916794",
"group__GeneralGroup.html#gaf5825891f4645db66db82c3b6aa2cffe",
"group__GeneralGroup.html#gafc1a1ad047dc4eb7b120e4cc9ab2c915",
"group__GeneralGroup.html#gga05195fdcf0d1d90b73a5d24b11150005a21c2e59531c8710156d34a3c30ac81d5",
"group__GeneralGroup.html#gga3b6b94f5ad3595b510d6842ee045d493ac9dec87e1252f2726ee58eac2c380518",
"group__GeneralGroup.html#ggaba42ec493818f2de36d60f069b34cee4aa3fd27e2bbcda0c7be0037ee70829384",
"group__GeneralGroup.html#ggafb89f8ecc2e2d580f7447ab6d7fb0bf7a26bbeb82785638e76fe2fefe89eee16f",
"group__MeshComponentsGroup.html#ga0dd9fd26a17b60590340314427a7a32c",
"group__PointCloudGroup.html#gab9585f4e631931775325d348d2b41f9b",
"group__SurfacePathSubgroup.html#ga51f2d8eb7df287db536671a753ba514e",
"namespaceMR.html#a702ed9db8088a82e968a09513db67ae7",
"namespaceMR_1_1MeshLoad.html#a949d7b6686c5cb76b565854e32918ea5",
"namespaceMR_1_1VoxelsLoad.html#a2b3126db75b88eeee5be2e16619f48be",
"structImGui_1_1SavedWindowPosParams.html#ae153555ca0fe067806fd161a5eafe2f6",
"structMR_1_1ContoursMeshAlignParams.html",
"structMR_1_1FillingSurface_1_1ParamsFacade.html",
"structMR_1_1ImGuiMeasurementIndicators_1_1Params.html#a7d12a250d3482201dab55d16f5b3e96c",
"structMR_1_1Line3Mesh.html",
"structMR_1_1Mesh.html#ac48c479f458af1facea8e79e38ed0d63",
"structMR_1_1OpenVdbFloatGrid.html",
"structMR_1_1PythonViewer_1_1UiValueUint.html",
"structMR_1_1SymMatrix2.html",
"structMR_1_1UI_1_1TestEngine_1_1detail_1_1UnderlyingValueTypeHelper.html",
"structWasm_1_1TypedArrayValType_3_01float_01_4.html"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';