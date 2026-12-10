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
"__all_8d_8mts.html#a0aaa2ca9f0e16f29713208cff96951ae",
"__all_8d_8mts.html#a1f002c0a8490afb2f5dd692e7d9b922d",
"__all_8d_8mts.html#a2e8ff155af057c8af1a27e1bca08b08c",
"__all_8d_8mts.html#a400bd4d1343d3b7ccb4eae7f1aad2657",
"__all_8d_8mts.html#a521df8bb144411cdb370570a3d0a931d",
"__all_8d_8mts.html#a679df3114ec1de8b05c05b2544b72a1a",
"__all_8d_8mts.html#a7aeab29473f14985be95bb4d9bb13d82",
"__all_8d_8mts.html#a8d2baa7028fc1c8e27bc13816e23a5a2",
"__all_8d_8mts.html#a9e541d48dee5c10d9894b82a4b31aed5a25760d958eab3eb8b633eac18e9529c2",
"__all_8d_8mts.html#ab0d0633003619cf167ea253add71ca3c",
"__all_8d_8mts.html#ac6c5d0e31451bebd8fad9f3863752350",
"__all_8d_8mts.html#ad9bd55d75b56472ebf4c7c25d4e3d2b9",
"__all_8d_8mts.html#aeba52bb4370574e20282ae007cd9af3f",
"__all_8d_8mts.html#afc6e90026099c08093d2dba767548f3ca4e81c184ac3ad48a389cd4454c4a05bb",
"classAABBTreePolyline2.html#acfde086fb193ae170b57233cb450eb1b",
"classAddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizePropertyType__diameter__MR__39aa344e4d984b5e84a0ec28f85ea294.html#a8a1246204a0339daf56d484eec7bc0b8",
"classAlphaShapeNei.html#a9066d3d6b90204db89da6a455b0b4531",
"classBSplineCurve.html#ad6a5a0c53224110b25f989e6aa210d8f",
"classBitSet.html#a742b753ffc693598d9c99ad1aac5a12a",
"classBox1i64.html#a7b05f3df9c0489e9f6397db44cf27012",
"classBox3i.html#aa21c974cda0545330a85ae4544a1f67c",
"classBuffer__MR__Id__MR__SurfaceDistanceStartTag__MR__Id__MR__SurfaceDistanceStartTag.html#aecadb26a23618cab10b0d1d63f5ad074",
"classCNCMachineSettings.html#a4d6990b782bcbb3d9eb775b108c952f7",
"classChangePointCloudPointsAction.html#aeca06d8e5012932ffbd7c9d08bc67cf3",
"classCircleObject.html#afa6265ac81da398a467c063811543903",
"classConeObject.html#a8d3551f84f45339346781064c626e587",
"classCutMeshParameters.html#a725f55b5914c5f0b7c40f5337a8c47ae",
"classDecimateSettings.html#a85a78f36dc514a744463a4fdfa1d51ad",
"classDistanceMap.html#adf4c730dcf5919408b7df7955c833c96",
"classDracoSaveOptions.html#ac6c7ffae20026e8c40cb567eefff5311",
"classEdgePathsBuilderT__MR__MetricToAStarPenalty.html#a2c64c35bc5cfcd3595e49b04e1d0278f",
"classEdges.html#adeff9e5740e6e94cf4355aa161800eb7",
"classFaceColors.html#ae67f53219d42e90bbf6d65d948fdefe1",
"classFastInSphereTesterSoS.html#a9661ea649d310c7e12c50630ed36f16b",
"classFeatures_1_1MeasureResult__BasicPart.html#a560cf7b457b9c50880e7484b30aa0f25",
"classFillHoleNicelySettings.html",
"classFixUndercuts_1_1FixParams.html#a6d3bb430545697ba34cdb9e2aec46275",
"classGraphEdgeBitSet.html#a1ce9fc503ae508f16db61b21ac900e18",
"classHeap__double__MR__GraphEdgeId__std__greater__double__Element.html#aec5e89c09cd42f9c8e6753e6b9eedbb6",
"classImage.html",
"classLine2d.html#a10e30d6546b5fa99c5174d45535dbf97",
"classLineSegm2f.html#abfc030d1267c1d6e416ff44bd2710179",
"classMarkedContour3f.html#a893c31b042dd7b56a0623b9f8377cedc",
"classMatrix4b.html#aad8c1e7ee1bf26c00c32efd66f28c565",
"classMeasurementObject.html#af99036809daa08fe309604d2c579c050",
"classMeshBuilder_1_1MeshPiece.html#affb7344fd8e4426a70c940890f355fa9",
"classMeshLoadSettings.html#aa85d7165365f0ddd6eeccf4195badfe0",
"classMeshOrPointsXf.html#a73d818df0003c32096ca25d7710e63d1",
"classMeshToVolumeParams.html#af13d37b9fe4f6c68b9494034e55280ed",
"classMinMaxArg__float__MR__VertId.html#a4319b3e4001a31ee90428b8347930256",
"classNesting_1_1Nesting3mfParams.html",
"classNoDefInit__MR__Id__MR__ICPElemtTag.html#a29c746a7420a5815c968fc491b95af41",
"classNodeBitSet.html#afe79c48def4b5aaab41d228d953e6f3d",
"classObject.html#a166735ceac08cd6d46522245c9eec6be",
"classObjectDistanceMap.html#abf1f54734f70f9468dda94d3e3b74e05",
"classObjectLabel.html#a4ddb1704a3418fc1033ee751c4e57628",
"classObjectLinesHolder.html#a39e28202d482d51b4be39ace49db7109",
"classObjectMesh.html#ac3e04bbc36550cf9087905bcaa6493e4",
"classObjectMeshHolder.html#afea1592ca43298d913beccb207f6dcce",
"classObjectPointsHolder.html#ac61bb7b3939f1806d8b255ae0b15be3c",
"classObjectVoxels.html#ad63b8fd0ee10b0ead5ec9d5ca60dfc20",
"classPartMapping.html#a98c757c435df2fe973bb1e8d6ac57834",
"classPlaneAccumulator.html#a5484a838bb2eaad44c1a05ce212a6654",
"classPointCloudApproxRelaxParams.html#a990e96858acb3e1687476b6d065f4b11",
"classPointObject.html#ac0adbaf4b43401d177399845e7145a44",
"classPointsSave_1_1CtmSavePointsOptions.html#aec93c717c60eb97c8b7e0c3b47e4f335",
"classPolylineToVolumeParams.html#a4a3af33227a51b590efd375db6fcd952",
"classPreciseVertCoords.html#a9d69ff180f969a91f5bf2b08841f12c5",
"classRadiusMeasurementObject.html#adbce316e3932d22950e7b212019a2033",
"classRemeshSettings.html#adefbca45d0920a13d93d39dc818d7079",
"classSegmPointd.html#aaea7a1f30f6eb6788020337e6fd2b240",
"classSignedDistanceToMeshOptions.html#ad1a1e94157a4696be31273571cd9397b",
"classSphereObject.html#a0b7ae6a239e555d3068a514d91545619",
"classSymMatrix2d.html#a3077b19e37e62ba128fa5d770590758e",
"classSymMatrix4b.html#acce5350cb004de9ec9a4d0c8c5fb71c1",
"classTextureId.html#a9d2b37b84deb5bbb5e53c0c1772c1a61",
"classTriPointd.html#acff2d95416e004846e8d63874ef478e2",
"classTwoLineSegmClosestPoints__float.html#a0e63c145c281e1b69b258c037a02f08c",
"classUndirectedEdge2RegionMap.html#afd212cc23ff4162154da1edfec479bb6",
"classUndirectedEdgeScalars.html#acc29eb41e74bb0f440d4d4e06a57166d",
"classVector2i.html#a22b82dd47ffaab5544d0c95d349b1d7e",
"classVector__MR__AABBTreeNode__MR__AABBTreeTraits__MR__UndirectedEdgeTag__MR__Box3f__MR__NodeId.html#a3a88c0ad43a9880df643a4ca14323a66",
"classVector__MR__BallPivotCandidate.html#acda874e18a5d18a121a1049bd169f82d",
"classVector__MR__EdgeId__MR__VertId.html#a0d5bcbb24f1ba792c6cd1a226e772f83",
"classVector__MR__GraphVertId__MR__GraphVertId.html#a5a69a0d83a24aac228e562c42dabe931",
"classVector__MR__Id__MR__SurfaceDistanceStartTag__MR__VertId.html#abaee6ef9c5ed20cabbd0683db56d450b",
"classVector__MR__Nesting__MeshXf__MR__ObjId.html#a56712d2cc16e16669a810b0413851d85",
"classVector__MR__OneMeshContour.html#ad589844ecc16c7f66229a1473bf047a2",
"classVector__MR__RegionId__MR__RegionId.html#a389e11e7ffdc96c46f80408249963ae8",
"classVector__MR__Vector2d__MR__VertId.html#a49526d269987d4ffa78ea124675f87ad",
"classVector__MR__Vector__MR__VarEdgeTri.html#a5bf6f85de8f03d4e3c2efaf8ac2a3400",
"classVector__MR__VertId__MR__EdgeId.html#acb9a62ffaa3c2003553f0958b9a98abd",
"classVector__char__MR__VertId.html#a028bab0eafee7beed3ec7170e0a70417",
"classVector__int__MR__FaceId.html#a2d85b9ef7e95c95ab12225935659c545",
"classVector__int__MR__VertId.html#a2d275f3f1b72f5ebf4427c178317f924",
"classVector__std__pair__MR__EdgeId__MR__EdgeId.html#a6ccf8d08a90cffa31bd732ca777431ef",
"classVert2RegionMap.html#a7af44be88f03b72092f987ad06a4c676",
"classVertCoords2.html#aa2b06635af70ede852ea4f323d33c8b7",
"classViewportProperty__MR__Color.html#a3b2b276984ea4e2c96d4af86332bcf71",
"classVolumeSegmenter.html#a99b0da8708be3cc6758d8186849f9dcd",
"classVoxelsLoad_1_1RasterFolderLoadSettings.html",
"classWeightedShell_1_1ParametersRegions__Region.html#aad524e0a23ec11cd1f71862c462958a7",
"classexpected__MR__Image__std__string.html#aeb844af29a50d98f1041e6bb48a6ad5e",
"classexpected__MR__UnionFind__MR__VertId__std__string.html",
"classexpected__std__vector__MR__EdgePoint__std__string.html",
"classphmap_1_1phmap__flat__hash__map__MR__FaceId__MR__FaceId__phmap__Hash__MR__FaceId__phmap__Eqcd1762e4f4fc85da55270bd5198458b8.html#a58e98627832311d613368e6b561cb07b",
"classphmap_1_1phmap__flat__hash__map__MR__ObjId__MR__ObjId__phmap__Hash__MR__ObjId__phmap__Equal0606eab110832bdff11810799cbc95d1.html#a7796e1a52b2d00ce2677b056ac1c003d",
"classphmap_1_1phmap__flat__hash__map__MR__UndirectedEdgeId__MR__UndirectedEdgeId__phmap__Hash__Mf83a2c048a46f31a8b7b154dcb0d3acc.html#a3a512208c13e524a9eafd2b71df6cf7c",
"classphmap_1_1phmap__flat__hash__map__MR__VoxelId__MR__VoxelId__phmap__Hash__MR__VoxelId__phmap_2298a25ed13a386a646c88a970305c3d.html",
"classstd__array__MR__Color__30.html#a2987ff650809b924f8edc48e44ae7977",
"classstd__function__MR__Processing__from__const__MR__MeshProjectionResult__ref__MR__Ball3f__ref.html#a7829727207787397550b51c8e0d022f3",
"classstd__function__expected__void__std__string__from__const__MR__SimpleVolumeMinMax__ref__int.html#a9046d6cc48e95ef037d128ff7a104e98",
"classstd__function__void__from__MR__VertId.html",
"classstd__optional__MR__MeshOrPointsXf.html#af96e6d23e5e57a129efb2a75c814aff2",
"classstd__optional__std__variant__MR__Sphere3f__MR__Features__Primitives__ConeSegment__MR__Features__Primitives__Plane.html#ac6e768f82a0ca9277b1a63395b173157",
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
"classstd__vector__MR__Image.html#a60ae2343c007e59f820d2368799da73b",
"classstd__vector__MR__MeshOrPointsXf__MR__Allocator__MR__MeshOrPointsXf.html#a3bd2736e9ce4a3bdcccf2dc9f10b11fe",
"classstd__vector__MR__NodeId__MR__Allocator__MR__NodeId.html",
"classstd__vector__MR__PlanarTriangulation__IntersectionInfo.html#a8cbe5633b578f80a79cd894008a505c8",
"classstd__vector__MR__SkyPatch.html#a4cb5765ad0330777067f8f135cce4b39",
"classstd__vector__MR__UnorientedTriangle.html#a3fb1d898ce5fe763d60184825e052e02",
"classstd__vector__MR__Vector3f.html#ab41d0fa76bf1601a05930859b952ff6b",
"classstd__vector__MR__VertId.html#a9fb5042536c2b059d33f4adc88ab89c0",
"classstd__vector__char.html#aeb8288bceccb9d81670d177f88b719ad",
"classstd__vector__int__MR__Allocator__int.html#a529cbe0da13b37ea02963173a58e3260",
"classstd__vector__std__filesystem__path__MR__Allocator__std__filesystem__path.html#aa2aa60b2ef0f333a3af9dcbeaf672c80",
"classstd__vector__std__shared__ptr__MR__ObjectDistanceMap.html#abf4a31ef9551d552fa7429da767b6e33",
"classstd__vector__std__variant__MR__Sphere3f__MR__Features__Primitives__ConeSegment__MR__Features__Primitives__Plane.html#a66dca3a84456e566efae58ff8e5f9667",
"classstd__vector__std__vector__MR__Vector3f.html#a63cf27ae85db251ff724067a435754d9",
"globals_func_d.html",
"index_8d_8mts.html#a1d51592765524ca25921a37a936cf9ad",
"index_8d_8mts.html#a3f747c933fbb4cc30d2397ed17e6ff5d",
"index_8d_8mts.html#a6202ae43613600377da0cce4194f9eed",
"index_8d_8mts.html#a859438868383d7e22dadf929af8d649a",
"index_8d_8mts.html#aa7105ec79edff0bd4d9172bc18051575",
"index_8d_8mts.html#aceac7647449f7cb28c4b8a3c0d7ddf43",
"index_8d_8mts.html#af3bcfdece99a842b6c92c092df720ff8",
"namespaceLinesLoad.html#a63cda85afc0e1f8f60d256969ea0a8e4",
"namespaceMeshSave.html#a5fe5400f9b3f13041bd1f052422a2afd",
"namespaceVoxelsLoad.html#a251d528f312ee6d5894fb41c3b0d718e"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';