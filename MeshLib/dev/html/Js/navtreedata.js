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
  [ "MeshLib JavaScript Docs", "index.html", [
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
      [ "C++", "../Cpp/APICppPage.html", null ],
      [ "Python", "../Py/APIPyPage.html", null ],
      [ "C", "../C/APICPage.html", null ],
      [ "C#", "../Csharp/APICsharpPage.html", null ],
      [ "JavaScript", "APIJsPage.html", [
        [ "Namespace List", "namespaces.html", [
          [ "Namespace List", "namespaces.html", "namespaces_dup" ],
          [ "Namespace Members", "namespacemembers.html", [
            [ "All", "namespacemembers.html", "namespacemembers_dup" ],
            [ "Functions", "namespacemembers_func.html", "namespacemembers_func" ],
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
            [ "Variables", "functions_vars.html", "functions_vars" ]
          ] ]
        ] ],
        [ "File List", "files.html", [
          [ "File List", "files.html", "files_dup" ],
          [ "File Members", "globals.html", [
            [ "All", "globals.html", "globals_dup" ],
            [ "Functions", "globals_func.html", "globals_func" ],
            [ "Enumerations", "globals_enum.html", null ],
            [ "Enumerator", "globals_eval.html", "globals_eval" ]
          ] ]
        ] ]
      ] ],
      [ "Rust", "../Rust/APIRustPage.html", null ],
      [ "Java", "../Java/APIJavaPage.html", null ]
    ] ],
    [ "Third-Party Dependencies", "../ThirdParty.html", null ]
  ] ]
];

var NAVTREEINDEX =
[
"../APIPage.html",
"__all_8d_8mts.html#a09c7ea6fae6f6e424bc44eeb2035d014",
"__all_8d_8mts.html#a1c9da30410b4d2b340fbfbbfecd33d27",
"__all_8d_8mts.html#a2b44634c0bd7e68b3e85bdcdd8be8371",
"__all_8d_8mts.html#a3ac4b12f982494a984f3b033f2df0dc6",
"__all_8d_8mts.html#a4a2238f0041a22ec2d5abc0961aae0ada82276a726cc182eef2c0a3bc2b82b381",
"__all_8d_8mts.html#a5d0cedd97901a071301896c7ab5dc016",
"__all_8d_8mts.html#a7033c25a76a8e819a6fbaca678a5943a",
"__all_8d_8mts.html#a80656e4c48bca16a7cbd40ebed19859a",
"__all_8d_8mts.html#a91515d49d4b71ac196851e221045d6f1",
"__all_8d_8mts.html#aa0cd5d6247afe2e143d7c1ee7bde6d19",
"__all_8d_8mts.html#ab152e38addc9865a033ed991583c1395af1d4d6ecf790e97123b51b05256bf117",
"__all_8d_8mts.html#ac6540f13eca0cd39ee5d590fbaf39615",
"__all_8d_8mts.html#ad751424f9b9ba2b6d81c5545dbb9d49c",
"__all_8d_8mts.html#ae880f87698bf24069065852353dd4e58",
"__all_8d_8mts.html#af95caa3bca9572c609cf8d9ed1ff1c40ab81b7469043e9c54603ca3aebbe38e90",
"classAABBTreeNode__MR__ObjTreeTraits.html#a38304394d5c03ddeae99b5656bb51926",
"classAddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizePropertyType__diameter.html#afc3c1632b9b47a03dd54fedec06a9803",
"classAddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizePropertyType__diameter__MR__e290c5c25ee8f33ce265340772290737.html#adc7fd693163c6d8a96bd8be5ee5938fd",
"classBMap__MR__Id__MR__ICPElemtTag__MR__Id__MR__ICPElemtTag.html#ae73f13fd6fbbc706d9aea947a9ec5c00",
"classBendTextAlongCurveParams.html#a9bac6f30e829c245ce3a497c105195c4",
"classBox1f.html#ae6a7ff7fcfd9bad9e8e01ca124f5fafc",
"classBox3f.html#a7eecea2e26af88228a56ce15c84332d4",
"classBuffer__MR__Id__MR__ICPElemtTag__MR__Id__MR__ICPElemtTag.html",
"classChangeDualMarchingCubesAction.html#ad926b84dfbfbed0b919b386b2a69f64c",
"classChangeSceneObjectsOrder.html#a1ed13e9d33a64eb6327d222186ee9e0d",
"classColorMapAggregator__MR__UndirectedEdgeTag__PartialColorMap.html#a0473908cc6f2befa6c3bd856239995ed",
"classConeObject.html#af25542eee19d1627fde7b461c0545f56",
"classCylinderObject.html#a120405678bc79aefd4cc55c9fd15f926",
"classDenoiseViaNormalsSettings.html#ad26092e1bc169ebab155999dc00d189c",
"classDistanceMeasurementObject.html#a1d5fb6f369e756454d039f9df08c8cbf",
"classEdgeBitSet.html#a93e10f432aba0a569c0804fe3e3cd89d",
"classEdgePoint.html#a8e90f6ea9d75a520b6788c41888d3ded",
"classFace2RegionMap.html#a69960c6c9fd1ddb15ef3cbfe76403b41",
"classFaceMap.html#a7caaeedbbe368830eae355bccb88264a",
"classFeatureObject.html#aa0f3170782f271dfdacc8ae30fbd2cf4",
"classFeatures_1_1Primitives_1_1Plane.html#a226a49d1e761abc5df3b61765a3be130",
"classFindDisorientationParams.html#ac9af7ee222052af07158e37601fd7cf9",
"classFreeFormDeformer.html#a6bd51cd01b5da9af3d11a26b62c46578",
"classGraphEdgeId.html#a6a978cb37ac8912fe50ebcdfb6621d3b",
"classICPProperties.html#a7b9cd4fd51870cf99b647d154c35965c",
"classIntrinsicDeloneSettings.html#a433f8d91b4e255dd6876357c23a3d1d8",
"classLineObject.html#a651d163510d82a77065d548285f6fc7b",
"classMapOrHashMap__MR__EdgeId__MR__EdgeId.html#a92117b0946f20ae9b490186d4153effe",
"classMatrix3d.html#ab7183b75cd79624ba500aea662467ba1",
"classMeasurementObject.html#a140905f2680de181cbff9d91fdedcc26",
"classMesh.html#ac135287930cf90bcf8f75fc767131a4d",
"classMeshComponents_1_1ExpandToComponentsParams.html#a085ecbedf0d97bd19ee4dbcc33552223",
"classMeshOnVoxelsT__const__MR__Mesh__MR__FunctionVolume.html#a687c2d00ed2cd0b0847b6befae4a8298",
"classMeshSave_1_1CtmSaveOptions.html#ade908bb3e6bbf2a71e83bce9b369fe0f",
"classMeshTriPoint.html#a17c0bcd457cb28e524d461ab68995122",
"classNesting_1_1BoxNestingCorner.html#a63cacd2bc6df032aa8aeebb74b8b27f6",
"classNoDefInit__MR__Id__MR__ICPElemtTag.html#a65590343fa66c373ee6b77434f9439fd",
"classNormalsToPoints__ISolver.html",
"classObject.html#a9a30acfc3cae448f74e9396e39720e9b",
"classObjectDistanceMap.html#aebe65c6b0216b621d55fc132c83043ef",
"classObjectLabel.html#aa2572a885d3fde4f09701ea0ad263a7e",
"classObjectLinesHolder.html#a72ab279e5043929f8aaafa4ce2c14b29",
"classObjectMesh.html#af8c5a8583b611383e47a12c9a1981f20",
"classObjectPoints.html#a3f65b75e294e0040a653ec7596f46513",
"classObjectSave_1_1Settings.html#aa8a5cb4bc7bd7486d58cd9c7a736fc9f",
"classObjectVoxels__VolumeRenderingParams.html",
"classPixelBitSet.html#a0cf064d7d940a95a320b1bf3e6dacc30",
"classPlaneObject.html#a360cfcc7dcec8412531c99b937a47532",
"classPointMeasurementObject.html#a29ae75472d31729ee68d1f187b7d7733",
"classPointOnFace.html#a58cddcfd218ee058aebb4f6ef6d7d880",
"classPolyline2.html#a19a71bb21d9a9986b7bf7d20ae9d41f4",
"classPolylineTopology.html#acad18c074a595ba0332aa17bc7f13781",
"classQuadraticForm3d.html",
"classRasterSaveSettings.html#ad7c947df21636d611cfff55714ae7cc5",
"classRigidXf3f.html#a09db63cd82bce7aa93ae6bdeb219720f",
"classSeparationPointStorage.html#a275eb8bb44cf5e2fb1bde5c2596ce05b",
"classSimpleVolumeMinMax.html#aa57bf8a992b7c43b677c3a4741dc73b5",
"classSphereObject.html#ab4f1c8e4673fbdcf75d2088cf3f1ec96",
"classSymMatrix3__unsigned__char.html#a7243a077f9d200f27b481e55daad819b",
"classSymMatrix4i64.html#abc82f5c84a533cd709b6c387e1190b21",
"classToolPathParams.html#a60f2b39caa5a07675a5740c5bcabc283",
"classTriangulation.html#a3476e46f1272460957c3040fd24e39e4",
"classUiRenderManager.html#a724938c20246570692ba70c6dc24ddff",
"classUndirectedEdgeMap.html#a1be690253b944653dfe30e69dfe347a4",
"classVdbVolume.html#af5ed44303620cd1e483398c120e9a6c6",
"classVector__MR__AABBTreeNode__MR__AABBTreeTraits__MR__UndirectedEdgeTag__MR__Box2f__MR__NodeId.html#a670edc122e6f73eea515c5570d2be9f0",
"classVector__MR__AlphaShapeNei.html#aeb1c0b5d11e68d49b9cbfa1b1b0279cd",
"classVector__MR__EdgeId__MR__FaceId.html#a8119e75328e8a7cd5c347137f400e928",
"classVector__MR__GraphEdgeId__MR__GraphEdgeId.html#ac1d62d2bd8fdb43053d3c625b5b60b32",
"classVector__MR__MeshBuilder__VertSpan__MR__FaceId.html#a66471b290f7d40b127f2a289fa2dc2d3",
"classVector__MR__NodeId__MR__NodeId.html#a17c741cb742b8af773560024b409ce23",
"classVector__MR__PixelId__MR__PixelId.html#a76860536b6ed2ec1d04aec74d2c65596",
"classVector__MR__ThreeVertIds.html",
"classVector__MR__Vector3i__MR__VertId.html#a7458a438e924f62180db80c81a9e69dd",
"classVector__MR__VertId.html#ae6b78b61e58f2d2c55e0054fcd8dcd9d",
"classVector__int.html#a2252ca6ffe576eebf197b35a684e3b80",
"classVector__std__array__float__33__MR__VertId.html#a7cbafcab171f87677b13288dcf3a1b20",
"classVert2RegionMap.html#ac454201dbc795037ec1562d53fca49c0",
"classVertCoords2.html#ad2f2bebeb638e139237fa9f26af3d863",
"classVisualObject.html",
"classVoxelBitSet.html#aef7aeb3b0279be39a269ab24e663210d",
"classWatershedGraph__BasinInfo.html#ab2e6cea1f22bac1dc771fa6988b69806",
"classexpected__MR__DistanceMap__std__string.html#a9aa663bd2aed0937a3da78b73c2ccbc3",
"classexpected__MR__Raster__std__string.html#a58392cd970b918dbd79f2fb69a7792a2",
"classexpected__MR__VoxelsLoad__DicomVolume__std__string.html#aa2525cb531045357c9da8af3c7d1df64",
"classexpected__std__vector__std__vector__MR__Vector2f__std__string.html#a60275cdc87f8e4d5d5684227d097df03",
"classphmap_1_1phmap__flat__hash__map__MR__Id__MR__ICPElemtTag__MR__Id__MR__ICPElemtTag__phmap__Hf3c144e684e491862d4c18f6552a3f02.html#ae910f304fa75cadd49d1dfe6474ecfe6",
"classphmap_1_1phmap__flat__hash__map__MR__UndirectedEdgeId__MR__EdgeId__phmap__Hash__MR__Undirec5486d11576c891b34217f3b24fda7dcf.html#afeed601dc612451d8b81b0eabcfb86ef",
"classphmap_1_1phmap__flat__hash__map__MR__VertId__MR__VertPathInfo__phmap__Hash__MR__VertId__phm4ab454b36134eb2f4ca486436e67bafe.html#ade7d4382df61bfd82533851443fb38d2",
"classphmap_1_1phmap__flat__hash__map__std__filesystem__path__std__string__phmap__Hash__std__file7fdcc8246726adcea056d07728750a15.html#a2745dd0f7709f58937c93d0d04aefd66",
"classstd__function__MR__MeshTriPoint__from__size__t.html#a3e66fb4830d8974266c4a09c243c6188",
"classstd__function__double__from__MR__VertId__MR__VertId__MR__VertId__MR__VertId.html#aa05190667ac9e405e1f779af13ffe160",
"classstd__function__void__from__MR__UndirectedEdgeId__const__MR__Vector2f__ref__float.html#ac40faef42a7c3fd7006f4814e5ed0ec2",
"classstd__optional__MR__Mesh.html#acb3f79e912ed46d1d7f411d2f43a9d00",
"classstd__optional__float.html#ac64a45cad257de59725cd8064615d00d",
"classstd__pair__const__MR__PixelId__MR__PixelId.html#a0f77744f6ffbee0f0d80fe19a324e78d",
"classstd__shared__ptr__MR__AngleMeasurementObject.html#a8d2ffda3fcd769c702f7a52e7d3f9d3f",
"classstd__shared__ptr__MR__ChangeMeshPointsAction.html#a018edeb866c2578d5dee3ba86851d6a4",
"classstd__shared__ptr__MR__ChangePointPointSelectionAction.html#acd2b951f16f10bc884aebe0d1ca0531c",
"classstd__shared__ptr__MR__DistanceMap.html#a3854f16a0256167a1e7eabc009ff1262",
"classstd__shared__ptr__MR__Nesting__IBoxNestingPriority.html#af47d36e6c8e8c83945b97cd01fc2f152",
"classstd__shared__ptr__MR__PartialChangeMeshDataAction.html#a77884ab87316a9f086c37431d1775bd0",
"classstd__shared__ptr__const__MR__Mesh.html#a1112064e0b359369f9e8a90fd4b7fe3d",
"classstd__variant__MR__Polynomial__double__0__MR__Polynomial__double__1__MR__Polynomial__double_355f2085f539f0809e9ed719c9982a1e.html#a997d5894062874811b7c93d91608fccc",
"classstd__vector__MR__AffineXf3f.html#a073d00e07ee0a64292c24b1c503afe18",
"classstd__vector__MR__CNCMachineSettings__RotationAxisName.html#ade85483b52882bfea561e62010ae034f",
"classstd__vector__MR__EdgePointPair.html#ae28cf84d114f9091912e6970a7e67c1c",
"classstd__vector__MR__FeatureObjectSharedProperty.html#a39cc30dad5d22468ca074a887b9bd6c4",
"classstd__vector__MR__GraphEdgeId__MR__Allocator__MR__GraphEdgeId.html#acb37b5f130ec7d74db2a60a7c5e45774",
"classstd__vector__MR__Line3d__MR__Allocator__MR__Line3d.html#a9038c58d7d54a219ab8c36e7c5a2df0b",
"classstd__vector__MR__MeshTexture__MR__Allocator__MR__MeshTexture.html#a613cb6e1ef38c0dc9c4b8773500631ce",
"classstd__vector__MR__ObjId__MR__Allocator__MR__ObjId.html#a6ba6377e86d7a96b124324a36f44c8fd",
"classstd__vector__MR__PointPair.html#a8f965c2b18e2f9a5a1706fcff3c9a21e",
"classstd__vector__MR__TextureId__MR__Allocator__MR__TextureId.html#a24ead32eed8c035f844f3f6f77101117",
"classstd__vector__MR__VdbVolume.html#a45859f80c29532c1beafb7d274bdf5e5",
"classstd__vector__MR__Vector3i.html#a4c449efdaeacffb0dac09ad5e5e056a7",
"classstd__vector__MR__VoxelBitSet.html#a4ed26c028127856c27af44d97e2ace50",
"classstd__vector__expected__MR__VoxelsLoad__DicomVolume__std__string.html#a4d276c9cf3692fd2dc02066c3f2accf3",
"classstd__vector__std__array__MR__VertId__2__MR__Allocator__std__array__MR__VertId__2.html#a73c24bee2c2cd82e18d0751493f6777d",
"classstd__vector__std__shared__ptr__MR__BasicUiRenderTask.html#af4027fc7346c3bbb86b77885959ac533",
"classstd__vector__std__shared__ptr__MR__ObjectVoxels.html#aa5239c419777565e1cf07cb1252a6da0",
"classstd__vector__std__vector__MR__Vector2d.html#aa8fe95adf19018ad923ef86cc1cd213f",
"functions_vars_g.html",
"index_8d_8mts.html#a115aa78a96cc17b13577b4d0796e031b",
"index_8d_8mts.html#a2c130a1f0b0de349cea222fd023ce631",
"index_8d_8mts.html#a4b6d73cd12f66c43385c7883c3614ec9",
"index_8d_8mts.html#a687cb926c01f42dbd353eb9e2f53ee34",
"index_8d_8mts.html#a85473765af4260f15c2a873dcad1e1c7",
"index_8d_8mts.html#a9fff40dffe9ea298004ae441b53113b7",
"index_8d_8mts.html#ac282c470e149b191c6d2c5cea79dee4d",
"index_8d_8mts.html#ae1b7db5c109fd495da84d2649f551a6c",
"index_8d_8mts.html#afe508e7611e527f64987e0de5fd545b3",
"namespaceMeshComponents.html#a1f27e04bc28d5cfd6ca83255ed29b6a4",
"namespacePlanarTriangulation.html#a6e792d0acf4c630431da9bf047c4417a",
"namespaceVoxelsSave.html#afde023b45ed7b2b5117bb402c5eca86c"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';