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
"__all_8d_8mts.html#a9178c3ca43e235bc720bfb43a2ecd93b",
"__all_8d_8mts.html#aa0d50d3cabeb937f50f0c872f516c1dc",
"__all_8d_8mts.html#ab152e38addc9865a033ed991583c1395af1d4d6ecf790e97123b51b05256bf117",
"__all_8d_8mts.html#ac6620d6c3a683c9b891284a97918fcfe",
"__all_8d_8mts.html#ad7909eddd75c641094eff6e11909eb99",
"__all_8d_8mts.html#ae88146369ce2ae19cb394ae8b4519164",
"__all_8d_8mts.html#af9682cf5595b952668c22e6389cbe040",
"classAABBTreeNode__MR__ObjTreeTraits.html#a4ee5c01ac14be346c4d52c8d1d431124",
"classAddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizePropertyType__diameter.html#afee4585bb5c9f6f0bd838545059579b0",
"classAddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizePropertyType__diameter__MR__e290c5c25ee8f33ce265340772290737.html#adc96a52ebb0c018038068b072319a62d",
"classBMap__MR__Id__MR__ICPElemtTag__MR__Id__MR__ICPElemtTag.html#af39a136b10cff6ba7a10a38898aab0a0",
"classBendTextAlongCurveParams.html#ac9b5f00d577b5b7aa77cd760bf3a2276",
"classBox1f.html#ae98606c37e01d6cf43a5b9dcb613b5e5",
"classBox3f.html#a8d1bba31bad4e8c9877c77ccbe7b9b90",
"classBuffer__MR__Id__MR__ICPElemtTag__MR__Id__MR__ICPElemtTag.html#a0257f7bc2db7183ea140ac71aaf34e9b",
"classChangeDualMarchingCubesAction.html#aea6bfd36d762964c5647dfd041c8618b",
"classChangeSceneObjectsOrder.html#a396ac6f7d7dd7b22716dd8c5988d83d2",
"classColorMapAggregator__MR__UndirectedEdgeTag__PartialColorMap.html#a07783f287d4003562fba69e342f0f47a",
"classConeObject.html#af42153e8f325ef93be890373b6844be4",
"classCylinderObject.html#a129ebab61740933d29a50d0c6d59627f",
"classDenoiseViaNormalsSettings.html#ae45959d09e59fb39893d6dd8d5eb1dc8",
"classDistanceMeasurementObject.html#a1defa202cc812383159c73493886f672",
"classEdgeBitSet.html#a95bbaf45980c5280e00f6b1596d5d920",
"classEdgePoint.html#a93e997c9dba8c2ba7d50d08608ec9d4f",
"classFace2RegionMap.html#a6bd5b379e9fabaef6ddc960f1566497e",
"classFaceMap.html#a88427a0c9c920f01093f875caacc8ef8",
"classFeatureObject.html#aa36ee4c282abd92ea097334ba48a0d0a",
"classFeatures_1_1Primitives_1_1Plane.html#a29406181dad66001b44dff780efc3a2b",
"classFindDisorientationParams.html#af1e3eb7c6c203fbcf343412507a9ec12",
"classFreeFormDeformer.html#a7a1208d6080ee62b6adad1c6da916ea3",
"classGraphEdgeId.html#a78e03a91a037aff7b7d095c00a00d443",
"classICPProperties.html#a918a5ac988471269899eb4105c2e10e9",
"classIntrinsicDeloneSettings.html#a80248f754a2c84be79ffd8a7e5de70f2",
"classLineObject.html#a6823e60bbc9b6f511aff5a8ed8505f7e",
"classMapOrHashMap__MR__EdgeId__MR__EdgeId.html#aa51c0cd79f8145317d61cc0ad3e58376",
"classMatrix3d.html#ad44f714afa6c5f0bec4e790e6e94695e",
"classMeasurementObject.html#a14adc7041c489d5aef15eaf132b6ca40",
"classMesh.html#ac2dcf24a92c2e7c2bb13a2a5ad865ba9",
"classMeshComponents_1_1ExpandToComponentsParams.html#a3368c3c5b2a576cb8cc577b7c384aafa",
"classMeshOnVoxelsT__const__MR__Mesh__MR__FunctionVolume.html#a6ee8bdee700a858d3276d4a5e6c8d6f7",
"classMeshSave_1_1CtmSaveOptions.html#ae210668855fbe765170896cd5b390b94",
"classMeshTriPoint.html#a20b36a0dd0a0c6fbb7ca2d6e9c43b9ae",
"classNesting_1_1BoxNestingCorner.html#a76c25da211375847790369d6b976ed39",
"classNoDefInit__MR__Id__MR__ICPElemtTag.html#a66303f941f69b57821516d63ef2a73cb",
"classNormalsToPoints__ISolver.html#a15163bb8d6c770dfae1260114c6e1dff",
"classObject.html#a9aadad78e1aa1c233ef7c840a34e9afb",
"classObjectDistanceMap.html#aebf77b1739937fc29fc01b14bdb6e736",
"classObjectLabel.html#aa3eebdc26c121da3ba89d67a01678f94",
"classObjectLinesHolder.html#a74c521555e0341fec85a91bc23cd6df0",
"classObjectMesh.html#af9ae0039fd2e34f05b22e08deeb929de",
"classObjectPoints.html#a4026bcaa16e7211b44a00b9efe7d531a",
"classObjectSave_1_1Settings.html#acc2a311a7c135b08690c9e9e82ad825f",
"classObjectVoxels__VolumeRenderingParams.html#a0544f4db35853f8ef4e0d385b00a96c1",
"classPixelBitSet.html#a0e6aadb668b868b1a01ecd92d865f2ea",
"classPlaneObject.html#a3a642d9a20642ae534d062ded99baa67",
"classPointMeasurementObject.html#a29f30ba03a89f1035b73390bb529c397",
"classPointOnFace.html#a6178c4c71f2aba5d0a267c1a6e388756",
"classPolyline2.html#a23f2903c2b072de3cdc8e7f20b01b74b",
"classPolylineTopology.html#acb60fd42a38cc8fde81ad090f39187b0",
"classQuadraticForm3d.html#a01d64363b7be59b180f39c18bed1e32a",
"classRebuildMeshSettings.html",
"classRigidXf3f.html#a1f02bf3dde223b03895387a15c13f59b",
"classSeparationPointStorage.html#a31ca0ae18eff04114c7a055192a3ba42",
"classSimpleVolumeMinMax.html#aae67274ceac9462d53fbf3fa89e676de",
"classSphereObject.html#ab67d77cb16f1dbe841c762972ab06a56",
"classSymMatrix3__unsigned__char.html#a77b05e89fa22fb69922d787ffd22376c",
"classSymMatrix4i64.html#ac54eae48d82e486ac48d5c02da984f16",
"classToolPathParams.html#a6e5d9332715099eba894be495d109c58",
"classTriangulation.html#a34fa37d892ee4c42dbaa2595c2764437",
"classUiRenderManager.html#a764b23dc5634af8552e4095e43764097",
"classUndirectedEdgeMap.html#a1d8c502097b259ef9441186d459b1dd5",
"classVdbVolume.html#afb6ba124142bc3ebd907d3c78e5013b4",
"classVector__MR__AABBTreeNode__MR__AABBTreeTraits__MR__UndirectedEdgeTag__MR__Box2f__MR__NodeId.html#a6a84077abf4d498c2a81ef710b16dff5",
"classVector__MR__AlphaShapeNei.html#af00e7a26983d87483c205db03e107c67",
"classVector__MR__EdgeId__MR__FaceId.html#a864c1d0de9fdf9e0513bcfcdb500f6e1",
"classVector__MR__GraphEdgeId__MR__GraphEdgeId.html#ac1fed2fefd65f9933ef58dd94e66f7d6",
"classVector__MR__MeshBuilder__VertSpan__MR__FaceId.html#a66a513ac9b61f1e1588ce387523dd4a7",
"classVector__MR__NodeId__MR__NodeId.html#a205370c2d49254511913087caeac6a4c",
"classVector__MR__PixelId__MR__PixelId.html#a800f9f298e5838a678f9066c1f046adf",
"classVector__MR__ThreeVertIds.html#a006e95333c423b1982b70883a72eb1c8",
"classVector__MR__Vector3i__MR__VertId.html#a74aa2f6dc7976e915886219de1fce0ef",
"classVector__MR__VertId.html#ae74a38446aa1295083330690522d5973",
"classVector__int.html#a2c171294e149ec9566db1b87778190e9",
"classVector__std__array__float__33__MR__VertId.html#a86a417b74f7bffeec7c5e31ccfbfe9fc",
"classVert2RegionMap.html#acd015f1b122a84f3068818ee9f410627",
"classVertCoords2.html#adbe7c209d3f3f0bbfb5da11231314b35",
"classVisualObject.html#a027d9bbfd2d40f69a0db22150f82bac4",
"classVoxelBitSet.html#aef8753d33f83faee9aa23f5d0ee0cdc2",
"classWatershedGraph__BasinInfo.html#ab5baa775523f0c95eed96ac59d93d289",
"classexpected__MR__DistanceMap__std__string.html#aa456e02b6bdfe5f5fc089f8182717b13",
"classexpected__MR__Raster__std__string.html#a8a9b1673c25132980c012926e3007a57",
"classexpected__MR__VoxelsLoad__DicomVolume__std__string.html#ad8e0b7457e1a22098b3eddc0f4f8c0e3",
"classexpected__std__vector__std__vector__MR__Vector2f__std__string.html#a838c154feeeea16bdd11a0f74b88fc59",
"classphmap_1_1phmap__flat__hash__map__MR__Id__MR__ICPElemtTag__MR__Id__MR__ICPElemtTag__phmap__Hf3c144e684e491862d4c18f6552a3f02.html#aea1747d1738fce29c7ead897bb042027",
"classphmap_1_1phmap__flat__hash__map__MR__UndirectedEdgeId__MR__EdgeId__phmap__Hash__MR__Undirecb07aa701e827768993e5cf9db3255e50.html",
"classphmap_1_1phmap__flat__hash__map__MR__VertId__MR__VertPathInfo__phmap__Hash__MR__VertId__phm4ab454b36134eb2f4ca486436e67bafe.html#ade9a5fea0d388d7bb8ce525a22c8e845",
"classphmap_1_1phmap__flat__hash__map__std__filesystem__path__std__string__phmap__Hash__std__file7fdcc8246726adcea056d07728750a15.html#a37d9cf6f3e509fb1e5207e8a163b8b98",
"classstd__function__MR__MeshTriPoint__from__size__t.html#a458082bbd4341ea2873b3b5be0bbb7fb",
"classstd__function__double__from__MR__VertId__MR__VertId__MR__VertId__MR__VertId.html#ab189ade4bd86ae1d4a3639eb4b5d12b6",
"classstd__function__void__from__MR__UndirectedEdgeId__const__MR__Vector2f__ref__float.html#adb7d8d20c050b167bfcaf2581147f16f",
"classstd__optional__MR__Mesh.html#adc6d532d61365046c42b3dace4b0d6fa",
"classstd__optional__std__string.html",
"classstd__pair__const__MR__PixelId__MR__PixelId.html#a4a8dad6449e76ab46987e8e0ef975dcb",
"classstd__shared__ptr__MR__AngleMeasurementObject.html#ab475661d1e115dfd3b6660ec0d738d1c",
"classstd__shared__ptr__MR__ChangeMeshPointsAction.html#a44cd97feddd2ee8d521f0d2e46dd7d74",
"classstd__shared__ptr__MR__ChangePointPointSelectionAction.html#ad3348d24ddfbe1ff10dc7c6cd883f97e",
"classstd__shared__ptr__MR__DistanceMap.html#a3d9444cdab78c421b99b8beda67c347e",
"classstd__shared__ptr__MR__Object.html",
"classstd__shared__ptr__MR__PartialChangeMeshDataAction.html#a87c01bb08c3d351b1875bfce016075db",
"classstd__shared__ptr__const__MR__Mesh.html#a1367c6c68cd904714f3d9f7d1cee1325",
"classstd__variant__MR__Polynomial__double__0__MR__Polynomial__double__1__MR__Polynomial__double_355f2085f539f0809e9ed719c9982a1e.html#aa231dcd618d9d083bcbe09433a8aae98",
"classstd__vector__MR__AffineXf3f.html#a134b0d82ef85ef3ad55b55463cc4a16f",
"classstd__vector__MR__CNCMachineSettings__RotationAxisName.html#ae662eb4bc5829d471a229767af67f6b4",
"classstd__vector__MR__EdgePointPair.html#af3a6b3a1c362b5be5bb47bc9c86d09ba",
"classstd__vector__MR__FeatureObjectSharedProperty.html#a3e0b2eda87cc40dbf39706ac3819abcf",
"classstd__vector__MR__GraphEdgeId__MR__Allocator__MR__GraphEdgeId.html#acf3bc0886007ea1aac1f22b5bb35ea5b",
"classstd__vector__MR__Line3d__MR__Allocator__MR__Line3d.html#a90e302b0a97213f22a1a1f97b0d72f75",
"classstd__vector__MR__MeshTexture__MR__Allocator__MR__MeshTexture.html#a78936cb6f41607b6ce76629d2f43be18",
"classstd__vector__MR__ObjId__MR__Allocator__MR__ObjId.html#a6cb6b2bdb34d030acd9c6c997f7c097b",
"classstd__vector__MR__PointPair.html#a957db37ddd8323f3a3ec4573ad75100c",
"classstd__vector__MR__TextureId__MR__Allocator__MR__TextureId.html#a2717de22e86aa4bb6794f4cfe56e38b4",
"classstd__vector__MR__VdbVolume.html#a45e2782688ac7e612be6aa8374c82fb0",
"classstd__vector__MR__Vector3i.html#a53a13ba608314487bede6fcfe7674c4f",
"classstd__vector__MR__VoxelBitSet.html#a59d95af123336863b8c4401f53d25e8a",
"classstd__vector__expected__MR__VoxelsLoad__DicomVolume__std__string.html#a69315e512d652574a3c657a84365e9f8",
"classstd__vector__std__array__MR__VertId__2__MR__Allocator__std__array__MR__VertId__2.html#a897a124cc12c31e1fbb1c0417f27d644",
"classstd__vector__std__shared__ptr__MR__BasicUiRenderTask.html#afb248898a1dc25ac732ae35ec03b4371",
"classstd__vector__std__shared__ptr__MR__ObjectVoxels.html#aab291ff367696fa52ad6ea422f8c2fb4",
"classstd__vector__std__vector__MR__Vector2d.html#ab00363169d472b1f3d4c083fb8ee93e7",
"functions_vars_h.html",
"index_8d_8mts.html#a119561e665950808eb009605466a4843",
"index_8d_8mts.html#a2c2c2707957d6c3277bea92eb04dbcfb",
"index_8d_8mts.html#a4b7dc53fc2ab34e804cc645b44e9c334",
"index_8d_8mts.html#a6880d3373309f563b8f373c6c39f5a41",
"index_8d_8mts.html#a856cb7db7393f7c62e2b724a28d21a24",
"index_8d_8mts.html#aa00636bac025724f8c9e267e5c426ef3",
"index_8d_8mts.html#ac2a4135bbab5151d68096592b5a00baf",
"index_8d_8mts.html#ae1c8806e29dac2108db66369cacfeac0",
"index_8d_8mts.html#afe755125f81e19ec4003f5bcdc4c814a",
"namespaceMeshComponents.html#a2666df6dec7df69a2017801f2a3764b4",
"namespacePlanarTriangulation.html#a7466936c2a391818bd808d1783e3a3b7",
"namespaceVoxelsSave.html#afef14f561e89ecabd30c481d1dd8caf8"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';